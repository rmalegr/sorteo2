"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Confetti } from "@/components/Confetti";
import { Fireworks } from "@/components/Fireworks";
import type { Participant, ConfettiConfig } from "@/lib/types";
import { Trophy } from "lucide-react";

interface WinnerDisplayProps {
  winner: Participant;
  onDrawAgain: () => void;
  confettiConfig: ConfettiConfig | null;
}

export function WinnerDisplay({ winner, onDrawAgain, confettiConfig }: WinnerDisplayProps) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <Confetti config={confettiConfig} />
      <Fireworks />
      <Card className="max-w-2xl w-full text-center bg-card/90 border-accent border-2 shadow-2xl animate-winner-card-in">
        <CardHeader className="pt-10">
          <div className="flex justify-center items-center flex-col">
            <Trophy className="w-24 h-24 text-accent drop-shadow-lg" />
            <CardTitle className="text-4xl font-bold mt-4 text-primary">Congratulations!</CardTitle>
            <p className="text-muted-foreground mt-2 text-lg">We have a winner!</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 pb-10">
            <div className="p-6 bg-secondary/50 rounded-lg">
                <p className="text-5xl md:text-7xl font-bold text-accent-foreground tracking-tight">
                    {winner.name} {winner.lastName}
                </p>
                <p className="text-xl text-muted-foreground mt-2">
                    ID: {winner.id} | Property: {winner.propertyNumber}
                </p>
            </div>
          <Button onClick={onDrawAgain} size="lg" className="text-lg font-semibold">
            Draw Again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
