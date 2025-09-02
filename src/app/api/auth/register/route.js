import { NextResponse } from 'next/server';
import { connectDB } from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { generateToken, setAuthCookie } from '../../../../lib/jwt-auth';

export async function POST(request) {
  try {
    await connectDB();

    const { name, email, password } = await request.json();

    // Validaciones
    if (!name || !email || !password) {
      return NextResponse.json({
        success: false,
        message: 'Todos los campos son requeridos'
      }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({
        success: false,
        message: 'La contraseña debe tener al menos 6 caracteres'
      }, { status: 400 });
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({
        success: false,
        message: 'El email ya está registrado'
      }, { status: 400 });
    }

    // Crear nuevo usuario
    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password
    });

    await user.save();

    // Generar token
    const token = generateToken(user._id);

    // Crear respuesta con cookie
    const response = NextResponse.json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: user.toPublicJSON(),
      token
    }, { status: 201 });

    // Configurar cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 30 * 24 * 60 * 60 // 30 días
    });

    return response;

  } catch (error) {
    console.error('Error en registro:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

