import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import { authOptions } from '../../lib/auth';
import NoSSR from '../../components/NoSSR';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/auth/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navegación superior */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-semibold text-gray-900">
                Agenda de Contactos
              </h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <NoSSR>
                <span className="text-sm text-gray-700">
                  Bienvenido, {session.user?.name || session.user?.email}
                </span>
              </NoSSR>
              <a
                href="/api/auth/signout"
                className="text-sm text-red-600 hover:text-red-800"
              >
                Cerrar sesión
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Contenido del dashboard */}
      {children}
    </div>
  );
}
