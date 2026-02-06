"use client";

import * as React from "react";
import { Search, CalendarDays, Clock, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";

export default function ConferenceFilters() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [activeFilter, setActiveFilter] = React.useState<string>("all");

  return (
    <div className="w-full flex flex-col md:flex-row items-center gap-3 mb-8">
      
      {/* 1. FILTRES GAUCHE : Boutons Fins */}
      <div className="flex items-center gap-1.5 p-1 bg-zinc-100/50 rounded-lg">
        {[
          { id: "all", label: "Tout" },
          { id: "available", label: "Disponible" },
          { id: "subscribed", label: "Inscrit" },
        ].map((filter) => (
          <Button
            key={filter.id}
            variant="none"
            onClick={() => setActiveFilter(filter.id)}
            className={cn(
              "h-8 px-4 text-xs font-medium transition-all rounded-md",
              activeFilter === filter.id 
                ? "bg-white text-black shadow-sm" 
                : "text-zinc-500 hover:text-zinc-800"
            )}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {/* 2. SEARCH BAR : Fine et élégante */}
      <div className="relative flex-1 w-full group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400 group-focus-within:text-black transition-colors" />
        <Input 
          placeholder="Rechercher..." 
          className="w-full h-9 pl-9 pr-4 bg-transparent border-zinc-200 rounded-lg text-sm focus-visible:ring-1 focus-visible:ring-zinc-400 focus-visible:border-zinc-400 placeholder:text-zinc-400 transition-all"
        />
      </div>

      {/* 3. DATE & TIME : Format Compact */}
      <Popover>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            className="h-9 px-3 gap-3 rounded-lg border-zinc-200 hover:bg-zinc-50 transition-all"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5 text-zinc-600" />
              <span className="text-xs font-semibold text-zinc-900">
                {date ? format(date, "dd MMM", { locale: fr }) : "Date"}
              </span>
            </div>
            
            <Separator orientation="vertical" className="h-4 bg-zinc-200" />
            
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-zinc-400" />
              <span className="text-xs font-medium text-zinc-500 tracking-tight">08:00 — 18:00</span>
            </div>
            <ChevronDown className="h-3 w-3 text-zinc-400" />
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-auto p-0 rounded-xl border-zinc-200 shadow-xl" align="end">
          <div className="p-3 bg-white">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              locale={fr}
              className="p-2"
            />
            
            <div className="mt-2 pt-3 border-t border-zinc-100 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1 space-y-1">
                  <span className="text-[10px] font-medium text-zinc-400 ml-1">Début</span>
                  <Input type="time" defaultValue="08:00" className="h-8 text-xs border-zinc-200 rounded-md" />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="text-[10px] font-medium text-zinc-400 ml-1">Fin</span>
                  <Input type="time" defaultValue="18:00" className="h-8 text-xs border-zinc-200 rounded-md" />
                </div>
              </div>
              <Button className="w-full h-8 bg-black text-white hover:bg-zinc-800 rounded-md text-xs font-medium">
                Appliquer
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}