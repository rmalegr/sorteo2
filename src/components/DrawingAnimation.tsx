"use client";
import type { Participant } from '@/lib/types';
import { useState, useEffect, useRef } from 'react';

/**
 * Componente que muestra una animación mientras se selecciona un ganador.
 * Recorre rápidamente los nombres de los participantes.
 * @param {object} props - Las propiedades del componente.
 * @param {Participant[]} props.participants - La lista de participantes del sorteo.
 * @returns {JSX.Element} El elemento JSX que renderiza la animación del sorteo.
 */
export function DrawingAnimation({ participants }: { participants: Participant[] }) {
    const [displayName, setDisplayName] = useState('');
    const frameId = useRef<number>(0);
    const lastUpdateTime = useRef(0);

    // Efecto que anima los nombres de los participantes.
    useEffect(() => {
        const updateInterval = 75; // ms

        /**
         * Función de animación que se ejecuta en cada fotograma para cambiar el nombre mostrado.
         * @param {number} timestamp - El tiempo actual de la animación.
         */
        const animate = (timestamp: number) => {
            if (timestamp - lastUpdateTime.current > updateInterval) {
                const randomParticipant = participants[Math.floor(Math.random() * participants.length)];
                setDisplayName(`${randomParticipant.name} ${randomParticipant.lastName}`);
                lastUpdateTime.current = timestamp;
            }
            frameId.current = requestAnimationFrame(animate);
        };

        frameId.current = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frameId.current);
    }, [participants]);

    return (
        <div className="flex flex-col items-center justify-center h-64 p-8 bg-card/50 rounded-lg shadow-inner">
            <p className="text-2xl text-primary font-semibold animate-pulse">Seleccionando un Ganador...</p>
            <div className="mt-4 text-4xl md:text-6xl font-bold text-accent h-20 flex items-center justify-center w-full overflow-hidden">
                <span className="transition-all duration-100 ease-in-out">{displayName}</span>
            </div>
        </div>
    );
}
