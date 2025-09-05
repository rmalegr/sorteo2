import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combina múltiples clases de Tailwind CSS en una sola cadena, resolviendo conflictos.
 * @param {...ClassValue[]} inputs - Una lista de valores de clase para combinar.
 * @returns {string} Una cadena de clases de CSS optimizada.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
