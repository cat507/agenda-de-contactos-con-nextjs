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

    const stats = await Contact.getStats(user.id);
    const statsData = stats[0] || {
      total: 0,
      favorites: 0,
      withBirthday: 0,
      withEmail: 0,
      withPhone: 0
    };

    return NextResponse.json({
      success: true,
      stats: statsData
    });

  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

