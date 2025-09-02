import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const { token } = req.nextauth;

    // Si el usuario está autenticado y va a /auth/login o /auth/register, redirigir a /dashboard
    if (token && (pathname.startsWith('/auth/login') || pathname.startsWith('/auth/register'))) {
      return NextResponse.redirect(new URL('/dashboard', req.url));
    }

    // Si el usuario no está autenticado y va a una ruta protegida, redirigir a /auth/login
    if (!token && pathname.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;
        
        // Rutas públicas que no requieren autenticación
        if (pathname === '/' || 
            pathname.startsWith('/api/auth') || 
            pathname.startsWith('/_next') || 
            pathname.startsWith('/favicon')) {
          return true;
        }
        
        // Rutas protegidas que requieren autenticación
        if (pathname.startsWith('/dashboard') || 
            pathname.startsWith('/contacts') || 
            pathname.startsWith('/profile') || 
            pathname.startsWith('/reminders')) {
          return !!token;
        }
        
        // Para otras rutas, permitir acceso
        return true;
      },
    },
  }
);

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

