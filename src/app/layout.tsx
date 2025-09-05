import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Sorteo de la Suerte',
  description: 'Una aplicación de sorteo festivo para rifas.',
};

/**
 * RootLayout es el componente principal de diseño que envuelve toda la aplicación.
 * @param {object} props - Las propiedades del componente.
 * @param {React.ReactNode} props.children - Los componentes hijos que se renderizarán dentro del diseño.
 * @returns {JSX.Element} El elemento JSX que representa el diseño raíz.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-gray-50">
        <Header />
        <div className="flex-grow">
          {children}
        </div>
        <Toaster />
        <footer className="w-full bg-gray-100 p-4 text-center text-gray-600 text-sm">
          <p>© 2025 Sorteo de la Suerte. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  );
}
