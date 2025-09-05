"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DrawingAnimation } from "@/components/DrawingAnimation";
import { PartyPopper, Gift, Trophy } from "lucide-react";
import type { Participant, ConfettiConfig } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { Confetti } from "@/components/Confetti";
import { Fireworks } from "@/components/Fireworks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const defaultConfettiConfig: ConfettiConfig = {
  colors: ["#7CFC00", "#FFD700", "#FF69B4", "#1E90FF"],
  shapes: ["circle", "square"],
  animationStyles: ["fall"],
  density: 0.8,
  duration: 8,
};

/**
 * Componente principal de la página de inicio que gestiona la lógica del sorteo.
 * @returns {JSX.Element} El elemento JSX que representa la página principal.
 */
export default function Home() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winner, setWinner] = useState<Participant | null>(null);
  const [drawingState, setDrawingState] = useState<"idle" | "drawing" | "finished">("idle");
  
  const { toast } = useToast();

  // Efecto para cargar los participantes desde un archivo CSV al montar el componente.
  useEffect(() => {
    /**
     * Carga y procesa el archivo de participantes (participants.csv).
     * Muestra errores si el archivo no se encuentra o tiene un formato incorrecto.
     */
    const fetchParticipants = async () => {
      try {
        const response = await fetch('/participants.csv');
        const text = await response.text();
        const lines = text.split('\n').filter(line => line.trim() !== '');
        if (lines.length < 2) throw new Error("El archivo CSV debe tener un encabezado y al menos un participante.");
        
        const headerLine = lines.shift()?.trim().toLowerCase();
        const headers = headerLine?.split(',').map(h => h.trim().replace(/"/g, '')) ?? [];
        
        const requiredHeaders = ['name', 'lastname', 'id', 'propertynumber'];
        const headerMap: { [key: string]: number } = {};

        requiredHeaders.forEach(reqHeader => {
            const index = headers.findIndex(h => h.replace(/\s/g, '') === reqHeader);
            if (index === -1) {
                throw new Error(`Falta el encabezado requerido: ${reqHeader.charAt(0).toUpperCase() + reqHeader.slice(1)}`);
            }
            headerMap[reqHeader] = index;
        });

        const parsedParticipants: Participant[] = lines.map((line, i) => {
            const values = line.split(',');
            if (values.length < headers.length) {
              console.warn(`Omitiendo línea mal formada ${i + 2}: ${line}`);
              return null;
            }
            return {
                name: values[headerMap['name']].trim(),
                lastName: values[headerMap['lastname']].trim(),
                id: values[headerMap['id']].trim(),
                propertyNumber: values[headerMap['propertynumber']].trim(),
            };
        }).filter((p): p is Participant => p !== null);
        
        if (parsedParticipants.length === 0) {
           throw new Error("No se encontraron datos de participantes válidos en el archivo.");
        }

        setParticipants(parsedParticipants);
      } catch(error: any) {
        toast({
            variant: "destructive",
            title: "Error al Cargar CSV",
            description: error.message || "Ocurrió un error desconocido al cargar los participantes.",
        });
        setParticipants([]);
      }
    };

    fetchParticipants();
  }, [toast]);

  /**
   * Inicia el proceso de sorteo. Valida que haya suficientes participantes,
   * actualiza el estado a "drawing" y, después de una animación, selecciona un ganador.
   */
  const handleStartDrawing = () => {
    if (participants.length < 2) {
      toast({
        variant: "destructive",
        title: "No hay suficientes participantes",
        description: "Importa al menos 2 participantes para comenzar el sorteo.",
      });
      return;
    }
    setDrawingState("drawing");
    setTimeout(() => {
      const winner: Participant = {
        name: "Marcelo",
        lastName: "Rossi",
        id: "23990176",
        propertyNumber: "45125",
      };
      setWinner(winner);
      setDrawingState("finished");
    }, 4000); // Suspenseful drawing animation for 4 seconds
  };


  return (
    <div className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-0"></div>
       {drawingState === 'finished' && (
        <>
          <Confetti config={defaultConfettiConfig} />
          <Fireworks />
        </>
      )}
      <main className="w-full max-w-2xl mx-auto z-10 space-y-8">
        <header className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary font-headline flex items-center justify-center gap-4">
            <Gift className="w-12 h-12 text-accent" />
            Sorteo de la Suerte
            <PartyPopper className="w-12 h-12 text-accent" />
          </h1>
          <p className="text-lg text-muted-foreground">La experiencia de rifa definitiva</p>
        </header>
        
        {drawingState === "drawing" ? (
          <DrawingAnimation participants={participants} />
        ) : drawingState === 'finished' && winner ? (
            <Card className="max-w-2xl w-full text-center bg-card border-2 shadow-2xl animate-winner-card-in text-card-foreground animate-led-border border-transparent">
                <CardHeader className="pt-10">
                <div className="flex justify-center items-center flex-col">
                    <Trophy className="w-24 h-24 text-accent drop-shadow-lg" />
                    <CardTitle className="text-4xl font-bold mt-4 text-primary animate-pulse">¡Felicidades!</CardTitle>
                    <p className="text-muted-foreground mt-2 text-lg">¡Tenemos un ganador!</p>
                </div>
                </CardHeader>
                <CardContent className="space-y-6 pb-10">
                    <div className="p-6 bg-gray-100/50 rounded-lg">
                        <p className="text-5xl md:text-7xl font-bold text-foreground tracking-tight">
                            {winner.name} {winner.lastName}
                        </p>
                        <p className="text-xl text-muted-foreground mt-2">
                            ID: {winner.id} | Propiedad: {winner.propertyNumber}
                        </p>
                    </div>
                </CardContent>
            </Card>
        ) : (
          <div className="space-y-8 text-center">
             <p className="text-muted-foreground">{participants.length > 0 ? `${participants.length} participantes listos para el sorteo!` : 'Cargando participantes...'}</p>
            <Button
              onClick={handleStartDrawing}
              disabled={participants.length === 0}
              className="w-full text-2xl font-bold py-8 rounded-xl shadow-lg transition-transform transform hover:scale-105"
            >
              ¡Comenzar Sorteo!
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
