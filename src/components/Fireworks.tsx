"use client";

import { useEffect, useState } from 'react';

/**
 * Crea un objeto de fuegos artificiales con una posición y partículas aleatorias.
 * @param {number} i - El índice para la clave única del fuego artificial.
 * @returns {object} Un objeto que representa un fuego artificial con su estilo y partículas.
 */
const createFirework = (i: number) => ({
  id: i,
  style: {
    left: `${Math.random() * 80 + 10}%`,
    top: `${Math.random() * 50 + 20}%`,
    animationDelay: `${Math.random() * 2}s`,
  },
  particles: Array.from({ length: 30 }).map((_, pIndex) => {
    const angle = (pIndex / 30) * 360;
    const radius = Math.random() * 50 + 50;
    return {
      id: pIndex,
      style: {
        backgroundColor: `hsl(${Math.random() * 360}, 100%, 70%)`,
        transform: `rotate(${angle}deg) translateX(${radius}px) scale(1)`,
        animation: `firework 0.8s ${0.8 + Math.random() * 0.4}s ease-out forwards`,
      },
    };
  }),
});

/**
 * Componente que muestra una animación de fuegos artificiales.
 * @returns {JSX.Element} El elemento JSX que renderiza los fuegos artificiales.
 */
export function Fireworks() {
  const [fireworks, setFireworks] = useState<ReturnType<typeof createFirework>[]>([]);

  // Efecto que genera los fuegos artificiales al montar el componente.
  useEffect(() => {
    const fireworkData = Array.from({ length: 5 }).map((_, i) => createFirework(i));
    setFireworks(fireworkData);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-50">
      {fireworks.map((fw) => (
        <div
          key={fw.id}
          className="absolute w-1 h-1 rounded-full"
          style={fw.style}
        >
          {fw.particles.map((p) => (
            <div
              key={p.id}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={p.style}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
