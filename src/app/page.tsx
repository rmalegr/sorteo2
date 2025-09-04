"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { WinnerDisplay } from "@/components/WinnerDisplay";
import { DrawingAnimation } from "@/components/DrawingAnimation";
import { PartyPopper, Gift } from "lucide-react";
import type { Participant, ConfettiConfig } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const defaultConfettiConfig: ConfettiConfig = {
  colors: ["#7CFC00", "#FFD700", "#FF69B4", "#1E90FF"],
  shapes: ["circle", "square"],
  animationStyles: ["fall"],
  density: 0.8,
  duration: 8,
};

export default function Home() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [winner, setWinner] = useState<Participant | null>(null);
  const [drawingState, setDrawingState] = useState<"idle" | "drawing" | "finished">("idle");
  
  const { toast } = useToast();

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        const response = await fetch('/participants.csv');
        const text = await response.text();
        const lines = text.split('\n').filter(line => line.trim() !== '');
        if (lines.length < 2) throw new Error("CSV file must have a header and at least one participant.");
        
        const headerLine = lines.shift()?.trim().toLowerCase();
        const headers = headerLine?.split(',').map(h => h.trim().replace(/"/g, '')) ?? [];
        
        const requiredHeaders = ['name', 'lastname', 'id', 'propertynumber'];
        const headerMap: { [key: string]: number } = {};

        requiredHeaders.forEach(reqHeader => {
            const index = headers.findIndex(h => h.replace(/\s/g, '') === reqHeader);
            if (index === -1) {
                throw new Error(`Missing required header: ${reqHeader.charAt(0).toUpperCase() + reqHeader.slice(1)}`);
            }
            headerMap[reqHeader] = index;
        });

        const parsedParticipants: Participant[] = lines.map((line, i) => {
            const values = line.split(',');
            if (values.length < headers.length) {
              console.warn(`Skipping malformed line ${i + 2}: ${line}`);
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
           throw new Error("No valid participant data found in the file.");
        }

        setParticipants(parsedParticipants);
      } catch(error: any) {
        toast({
            variant: "destructive",
            title: "CSV Loading Error",
            description: error.message || "An unknown error occurred while loading participants.",
        });
        setParticipants([]);
      }
    };

    fetchParticipants();
  }, [toast]);


  const handleStartDrawing = () => {
    if (participants.length < 2) {
      toast({
        variant: "destructive",
        title: "Not enough participants",
        description: "Please import at least 2 participants to start the draw.",
      });
      return;
    }
    setDrawingState("drawing");
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * participants.length);
      setWinner(participants[randomIndex]);
      setDrawingState("finished");
    }, 4000); // Suspenseful drawing animation for 4 seconds
  };

  const handleDrawAgain = () => {
    setWinner(null);
    setDrawingState("idle");
  };

  if (drawingState === "finished" && winner) {
    return <WinnerDisplay winner={winner} onDrawAgain={handleDrawAgain} confettiConfig={defaultConfettiConfig} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-0"></div>
      <main className="w-full max-w-2xl mx-auto z-10 space-y-8">
        <header className="text-center space-y-4">
          <div className="flex justify-center">
            <Image
              src="https://picsum.photos/100"
              alt="Custom Logo"
              width={100}
              height={100}
              className="rounded-full"
              data-ai-hint="logo"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary font-headline flex items-center justify-center gap-4">
            <Gift className="w-12 h-12 text-accent" />
            Lucky Draw Bonanza
            <PartyPopper className="w-12 h-12 text-accent" />
          </h1>
          <p className="text-lg text-muted-foreground">The ultimate raffle experience</p>
        </header>
        
        {drawingState === "drawing" ? (
          <DrawingAnimation participants={participants} />
        ) : (
          <div className="space-y-8 text-center">
             <p className="text-muted-foreground">{participants.length > 0 ? `${participants.length} participants ready for the draw!` : 'Loading participants...'}</p>
            <Button
              onClick={handleStartDrawing}
              disabled={participants.length === 0}
              className="w-full text-2xl font-bold py-8 rounded-xl shadow-lg transition-transform transform hover:scale-105 bg-gradient-to-r from-primary to-green-400 text-primary-foreground"
            >
              Start Drawing!
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
