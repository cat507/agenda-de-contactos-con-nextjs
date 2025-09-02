import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb';
import { getAuthUser } from '../../../../lib/jwt-auth';
import Contact from '../../../../models/Contact';

export async function GET(request) {
  try {
    // Verificar autenticación
    const user = await getAuthUser(request);
    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'No autorizado'
      }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const { days = 30 } = Object.fromEntries(searchParams.entries());

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + parseInt(days));

    const contacts = await Contact.find({
      user: user.id,
      birthday: {
        $exists: true,
        $ne: null
      },
      $expr: {
        $and: [
          { $gte: [{ $month: '$birthday' }, startDate.getMonth() + 1] },
          { $lte: [{ $month: '$birthday' }, endDate.getMonth() + 1] }
        ]
      }
    }).sort({ birthday: 1 });

    return NextResponse.json({
      success: true,
      contacts
    });

  } catch (error) {
    console.error('Error al obtener cumpleaños próximos:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

