"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';

/**
 * Componente de encabezado que incluye el logo, el título y un menú de navegación adaptable.
 * @returns {JSX.Element} El elemento JSX que representa el encabezado.
 */
export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-card shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center gap-3">
              <Image
                src="/logo-muni.png"
                alt="Logo"
                width={100}
                height={100}
                className="h-10 w-auto rounded-full"
                data-ai-hint="logo"
              />
              <span className="text-xl font-bold text-primary hidden sm:inline">Sorteo de la Suerte</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="text-foreground hover:bg-gray-200/50 px-3 py-2 rounded-md text-sm font-medium">
                Inicio
              </Link>
              {/* Puedes agregar más enlaces de navegación aquí */}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-gray-200/60 inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-800 hover:bg-gray-300/70 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-primary"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:bg-gray-200/50 block px-3 py-2 rounded-md text-base font-medium">
              Inicio
            </Link>
            {/* Puedes agregar más enlaces de navegación aquí */}
          </div>
        </div>
      )}
    </header>
  );
}
