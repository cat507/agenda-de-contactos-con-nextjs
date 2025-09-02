import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb';
import { getAuthUser } from '../../../../lib/jwt-auth';
import Contact from '../../../../models/Contact';

// GET - Obtener contacto por ID
export async function GET(request, { params }) {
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

    return NextResponse.json({
      success: true,
      contact
    });

  } catch (error) {
    console.error('Error al obtener contacto:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

// PUT - Actualizar contacto
export async function PUT(request, { params }) {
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
      }, { status: 401 });
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { ...contact.toObject(), ...await request.json() },
      { new: true, runValidators: true }
    );

    return NextResponse.json({
      success: true,
      message: 'Contacto actualizado exitosamente',
      contact: updatedContact
    });

  } catch (error) {
    console.error('Error al actualizar contacto:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

// DELETE - Eliminar contacto
export async function DELETE(request, { params }) {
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

    await Contact.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: 'Contacto eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error al eliminar contacto:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

