"use client";

import { CheckCircle2, Clock, MapPin, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const MY_PROGRAM = [
  {
    id: "1",
    time: "09:00",
    title: "Introduction au Design System",
    location: "Salle A01",
    status: "past", // past, current, upcoming
    author: "Alice Martin",
  },
  {
    id: "2",
    time: "11:30",
    title: "Workshop: React Server Components",
    location: "Lab Tech",
    status: "current",
    author: "Jean Dupont",
  },
  {
    id: "3",
    time: "14:30",
    title: "Le futur de l'IA générative",
    location: "Amphithéâtre",
    status: "upcoming",
    author: "Marc Levy",
  },
];

export default function MyProgramPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Mon Programme</h1>
        <p className="text-zinc-500 text-sm mt-2">
          Retrouvez l'ordre chronologique de vos conférences réservées.
        </p>
      </div>

      <div className="relative">
        {/* Ligne verticale de la Timeline */}
        <div className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-zinc-200" />

        <div className="space-y-12">
          {MY_PROGRAM.map((item, index) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineItem({ item }: { item: typeof MY_PROGRAM[0] }) {
  const isPast = item.status === "past";
  const isCurrent = item.status === "current";

  return (
    <div className="relative flex gap-8 group">
      {/* Indicateur de temps sur la ligne */}
      <div className={cn(
        "relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white shadow-sm transition-colors",
        isPast ? "bg-zinc-400" : isCurrent ? "bg-black" : "bg-zinc-100"
      )}>
        {isPast ? (
          <CheckCircle2 className="h-4 w-4 text-white" />
        ) : (
          <div className={cn("h-2 w-2 rounded-full", isCurrent ? "bg-white animate-pulse" : "bg-white")} />
        )}
      </div>

      {/* Contenu de la conférence */}
      <div className="flex-1 pt-0.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-3">
            <span className={cn(
              "text-sm font-bold tracking-tighter w-12",
              isPast ? "text-zinc-400" : "text-black"
            )}>
              {item.time}
            </span>
            <Badge variant={isCurrent ? "default" : "outline"} className={cn(
              "text-[10px] uppercase font-bold px-2 py-0",
              isPast && "opacity-50"
            )}>
              {isPast ? "Terminé" : isCurrent ? "En cours" : "À venir"}
            </Badge>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-black">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>

        <div className={cn(
          "p-5 rounded-xl border transition-all",
          isCurrent 
            ? "bg-white border-zinc-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ring-1 ring-zinc-900" 
            : "bg-zinc-50/50 border-zinc-200",
          isPast && "opacity-60 grayscale-[0.5]"
        )}>
          <h3 className="font-bold text-base text-zinc-900 mb-1">{item.title}</h3>
          <p className="text-xs text-zinc-500 mb-4 font-medium">Par {item.author}</p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5" />
              {item.location}
            </div>
            <Separator orientation="vertical" className="h-3 bg-zinc-300" />
            <div className="flex items-center gap-1.5 text-xs text-zinc-500">
              <Clock className="h-3.5 w-3.5" />
              45 min
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}