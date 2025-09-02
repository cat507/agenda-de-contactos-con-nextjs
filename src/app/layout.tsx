import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from '../components/Providers';
import HydrationFix from '../components/HydrationFix';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Agenda de Contactos - Sistema de Gestión Personal',
  description: 'Gestiona tus contactos personales de manera eficiente y organizada',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body 
        className={`${inter.className} font-sans antialiased bg-gray-50 min-h-screen`}
        suppressHydrationWarning={true}
      >
        <HydrationFix />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
