import { NextResponse } from 'next/server';
import { connectDB } from '../../../../../lib/mongodb';
import { getAuthUser } from '../../../../../lib/jwt-auth';
import Contact from '../../../../../models/Contact';

export async function PATCH(request, { params }) {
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
    const { id } = await params;

    const contact = await Contact.findOne({ _id: id, user: user.id });
    if (!contact) {
      return NextResponse.json({
        success: false,
        message: 'Contacto no encontrado'
      }, { status: 404 });
    }

    contact.isArchived = !contact.isArchived;
    await contact.save();

    return NextResponse.json({
      success: true,
      message: `Contacto ${contact.isArchived ? 'archivado' : 'desarchivado'} exitosamente`,
      contact
    });

  } catch (error) {
    console.error('Error al archivar contacto:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

