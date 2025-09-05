"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Confetti } from "@/components/Confetti";
import { Fireworks } from "@/components/Fireworks";
import type { Participant, ConfettiConfig } from "@/lib/types";
import { Trophy } from "lucide-react";

interface WinnerDisplayProps {
  winner: Participant;
  confettiConfig: ConfettiConfig | null;
}

/**
 * Componente para mostrar la información del ganador con efectos de celebración.
 * @param {WinnerDisplayProps} props - Las propiedades del componente.
 * @returns {JSX.Element} El elemento JSX que muestra la tarjeta del ganador.
 */
export function WinnerDisplay({ winner, confettiConfig }: WinnerDisplayProps) {
  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <Confetti config={confettiConfig} />
      <Fireworks />
      <Card className="max-w-2xl w-full text-center bg-slate-800/95 border-accent border-2 shadow-2xl animate-winner-card-in text-slate-100">
        <CardHeader className="pt-10">
          <div className="flex justify-center items-center flex-col">
            <Trophy className="w-24 h-24 text-accent drop-shadow-lg" />
            <CardTitle className="text-4xl font-bold mt-4 text-primary">¡Felicidades!</CardTitle>
            <p className="text-slate-400 mt-2 text-lg">¡Tenemos un ganador!</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-10">
            <div className="p-6 bg-slate-700/50 rounded-lg">
                <p className="text-5xl md:text-7xl font-bold text-slate-50 tracking-tight">
                    {winner.name} {winner.lastName}
                </p>
                <p className="text-xl text-slate-400 mt-2">
                    ID: {winner.id} | Propiedad: {winner.propertyNumber}
                </p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
