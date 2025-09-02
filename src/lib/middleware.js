import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Rutas completamente públicas que NO deben pasar por el middleware
  const publicPaths = [
    '/auth/login',
    '/auth/register',
    '/api/auth/login',
    '/api/auth/register',
    '/api/auth/logout'
  ];

  // Rutas que requieren autenticación
  const protectedPaths = [
    '/',
    '/contacts',
    '/profile',
    '/reminders',
    '/api/contacts',
    '/api/profile'
  ];

  // Si es una ruta pública, permitir acceso sin verificación
  if (publicPaths.some(path => pathname.startsWith(path))) {
    // Si ya está autenticado y va a login/register, redirigir al dashboard
    const token = request.cookies.get('auth-token')?.value;
    if (token && (pathname.startsWith('/auth/login') || pathname.startsWith('/auth/register'))) {
      try {
        jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
        return NextResponse.redirect(new URL('/', request.url));
      } catch (error) {
        // Token inválido, limpiar cookie y continuar
        const response = NextResponse.next();
        response.cookies.delete('auth-token');
        return response;
      }
    }
    return NextResponse.next();
  }

  // Si es una ruta protegida, verificar autenticación
  if (protectedPaths.some(path => pathname.startsWith(path))) {
    const token = request.cookies.get('auth-token')?.value;

    if (!token) {
      // No hay token, redirigir a login
      if (pathname.startsWith('/api/')) {
        return NextResponse.json(
          { success: false, message: 'No autorizado' },
          { status: 401 }
        );
      } else {
        return NextResponse.redirect(new URL('/auth/login', request.url));
      }
    }

    try {
      // Verificar token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
      
      // Agregar información del usuario a la request
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', decoded.userId);
      requestHeaders.set('x-user-email', decoded.email || '');

      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } catch (error) {
      // Token inválido, limpiar cookie y redirigir a login
      if (pathname.startsWith('/api/')) {
        return NextResponse.json(
          { success: false, message: 'Token inválido' },
          { status: 401 }
        );
      } else {
        const response = NextResponse.redirect(new URL('/auth/login', request.url));
        response.cookies.delete('auth-token');
        return response;
      }
    }
  }

  // Para cualquier otra ruta, permitir acceso
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};

