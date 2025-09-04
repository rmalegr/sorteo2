"use client";

import type { FormEvent } from "react";
import { useState, useTransition, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ParticipantImport } from "@/components/ParticipantImport";
import { WinnerDisplay } from "@/components/WinnerDisplay";
import { DrawingAnimation } from "@/components/DrawingAnimation";
import { PartyPopper, Gift, Loader2 } from "lucide-react";
import type { Participant, ConfettiConfig } from "@/lib/types";
import { getConfettiConfig } from "./actions";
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
  const [confettiTheme, setConfettiTheme] = useState("grand prize winner");
  const [confettiConfig, setConfettiConfig] = useState<ConfettiConfig | null>(defaultConfettiConfig);
  
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    if (drawingState === "finished" && winner) {
      // Trigger confetti when winner is decided
    }
  }, [drawingState, winner]);

  const handleParticipantsImport = (newParticipants: Participant[]) => {
    setParticipants(newParticipants);
    setWinner(null);
    setDrawingState("idle");
    toast({
      title: "Success!",
      description: `${newParticipants.length} participants imported.`,
      className: "bg-primary text-primary-foreground"
    })
  };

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

  const handleCustomizeConfetti = (e: FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        if (!confettiTheme.trim()) {
           toast({
            variant: "destructive",
            title: "Theme is empty",
            description: "Please enter a theme to customize the confetti.",
          });
          return;
        }
        const result = await getConfettiConfig({ theme: confettiTheme });
        const parsedConfig = JSON.parse(result.confettiConfiguration);
        setConfettiConfig(parsedConfig);
        toast({
          title: "Confetti Customized!",
          description: `Theme set to "${confettiTheme}".`,
          className: "bg-accent text-accent-foreground"
        });
      } catch (error) {
        console.error("Failed to customize confetti:", error);
        setConfettiConfig(defaultConfettiConfig);
        toast({
          variant: "destructive",
          title: "Customization Failed",
          description: "Could not generate theme. Using default confetti.",
        });
      }
    });
  };

  if (drawingState === "finished" && winner) {
    return <WinnerDisplay winner={winner} onDrawAgain={handleDrawAgain} confettiConfig={confettiConfig} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm z-0"></div>
      <main className="w-full max-w-4xl mx-auto z-10 space-y-8">
        <header className="text-center space-y-2">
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>1. Import Participants</CardTitle>
                <CardDescription>Upload a .CSV file with participant data.</CardDescription>
              </CardHeader>
              <CardContent>
                <ParticipantImport onImport={handleParticipantsImport} />
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>2. Customize Celebration</CardTitle>
                  <CardDescription>Use AI to tailor the confetti to your event theme!</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCustomizeConfetti} className="space-y-4">
                    <Input
                      placeholder="e.g., 'company anniversary', 'christmas party'"
                      value={confettiTheme}
                      onChange={(e) => setConfettiTheme(e.target.value)}
                      className="bg-white"
                    />
                    <Button type="submit" className="w-full" disabled={isPending}>
                      {isPending ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Customizing...</>
                      ) : (
                        "Generate Confetti Theme"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Button
                onClick={handleStartDrawing}
                disabled={participants.length === 0}
                className="w-full text-2xl font-bold py-8 rounded-xl shadow-lg transition-transform transform hover:scale-105 bg-gradient-to-r from-primary to-green-400 text-primary-foreground"
              >
                Start Drawing!
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
