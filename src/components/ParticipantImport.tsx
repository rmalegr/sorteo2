"use client";

import type { ChangeEvent } from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Upload } from "lucide-react";
import type { Participant } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface ParticipantImportProps {
  onImport: (participants: Participant[]) => void;
}

export function ParticipantImport({ onImport }: ParticipantImportProps) {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [fileName, setFileName] = useState("");
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "text/csv") {
        toast({
            variant: "destructive",
            title: "Invalid File Type",
            description: "Please upload a .csv file.",
        });
        return;
    }

    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      parseCSV(text);
    };
    reader.readAsText(file);
  };

  const parseCSV = (fileContent: string) => {
    try {
        const lines = fileContent.split('\n').filter(line => line.trim() !== '');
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
        onImport(parsedParticipants);
    } catch(error: any) {
        toast({
            variant: "destructive",
            title: "CSV Parsing Error",
            description: error.message || "An unknown error occurred while parsing.",
        });
        setParticipants([]);
        onImport([]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <label htmlFor="csv-upload" className="w-full">
            <Button asChild className="w-full cursor-pointer">
                <span>
                    <Upload className="mr-2 h-4 w-4" />
                    {fileName ? `File: ${fileName}` : "Choose CSV File"}
                </span>
            </Button>
            <Input id="csv-upload" type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
        </label>
      </div>
      {participants.length > 0 && (
        <>
            <p className="text-sm text-muted-foreground">{participants.length} participants loaded.</p>
            <ScrollArea className="h-48 w-full rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Last Name</TableHead>
                    <TableHead>ID</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {participants.map((p, index) => (
                    <TableRow key={`${p.id}-${index}`}>
                    <TableCell>{p.name}</TableCell>
                    <TableCell>{p.lastName}</TableCell>
                    <TableCell>{p.id}</TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </ScrollArea>
        </>
      )}
    </div>
  );
}
