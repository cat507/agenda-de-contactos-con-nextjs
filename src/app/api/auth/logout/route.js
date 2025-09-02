import { NextResponse } from 'next/server';

export async function POST() {
  try {
    // Crear respuesta limpiando la cookie
    const response = NextResponse.json({
      success: true,
      message: 'Logout exitoso'
    });

    // Limpiar cookie de autenticación
    response.cookies.set('auth-token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 0
    });

    return response;
  } catch (error) {
    console.error('Error en logout:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

