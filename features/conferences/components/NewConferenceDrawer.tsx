"use client";

import * as React from "react";
import { 
  CalendarDays, MapPin, User, X, Users, 
  ArrowRight, Hash, Camera, ImageIcon, Loader2
} from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { toast } from "sonner";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { createConferenceAction } from "@/features/conferences/actions";

export default function CreateConferenceSheet({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, setIsPending] = React.useState(false);

  // États du formulaire
  const [date, setDate] = React.useState<Date>();
  const [startTime, setStartTime] = React.useState("10:00");
  const [endTime, setEndTime] = React.useState("11:00");
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [capacity, setCapacity] = React.useState("");
  const [tags, setTags] = React.useState<string[]>(["Design"]);
  const [tagInput, setTagInput] = React.useState("");
  const [authorName, setAuthorName] = React.useState("");
  const [authorJob, setAuthorJob] = React.useState("");

  // Médias
  const [coverImage, setCoverImage] = React.useState<string | null>(null);
  const [authorImage, setAuthorImage] = React.useState<string | null>(null);

  const toBase64 = (file: File): Promise<string> => 
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'author') => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image trop lourde (max 2MB)");
        return;
      }
      const base64 = await toBase64(file);
      type === 'cover' ? setCoverImage(base64) : setAuthorImage(base64);
    }
  };

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput("");
    }
  };

  const onSubmit = async () => {
    if (!title || !date || !authorName) {
      toast.error("Veuillez remplir les champs obligatoires (Titre, Date, Auteur)");
      return;
    }

    setIsPending(true);

    const combineDateAndTime = (baseDate: Date, timeStr: string) => {
      const [hours, minutes] = timeStr.split(':').map(Number);
      const newDate = new Date(baseDate);
      newDate.setHours(hours, minutes, 0, 0);
      return newDate;
    };
  
  const start = combineDateAndTime(date, startTime);
  const end = combineDateAndTime(date, endTime);


    const result = await createConferenceAction({
      title,
      description,
      startDate: start,
      endDate: end,
      location,
      capacity: capacity ? parseInt(capacity) : undefined,
      tags,
      authorName,
      authorJob,
      coverImage: coverImage || undefined,
      authorImage: authorImage || undefined
    });

    if (result.success) {
      toast.success("Conférence publiée avec succès");
      setIsOpen(false);
    } else {
      toast.error(result.error);
    }
    setIsPending(false);
  };

  const HOURS = Array.from({ length: 96 }, (_, i) => {
    const h = Math.floor(i / 4).toString().padStart(2, '0');
    const m = (i % 4 * 15).toString().padStart(2, '0');
    return `${h}:${m}`;
  });

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent side="left" className="w-full sm:max-w-xl p-0 flex flex-col bg-white overflow-hidden">
        <SheetHeader className="p-8 pb-6 border-b border-zinc-50">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">Studio / 2026</span>
          <SheetTitle className="text-2xl font-semibold tracking-tighter italic">CREATE_SESSION</SheetTitle>
        </SheetHeader>

        <form className="flex-1 overflow-y-auto px-8 py-8 space-y-10 custom-scrollbar" onSubmit={e => e.preventDefault()}>
          
          {/* 1. DATE & TIME */}
          <div className="space-y-4">
            <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Timing</Label>
            <div className="flex items-center w-fit h-14 bg-zinc-50 rounded-2xl px-3 border border-zinc-100">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="ghost" className="h-10 text-xs font-bold gap-2 hover:bg-white rounded-xl">
                    <CalendarDays className="h-4 w-4 text-zinc-400" />
                    {date ? format(date, "dd MMM", { locale: fr }) : "Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0 border-zinc-200 shadow-2xl" align="start">
                  <Calendar mode="single" selected={date} onSelect={setDate} locale={fr} />
                </PopoverContent>
              </Popover>
              <div className="w-[1px] h-6 bg-zinc-200 mx-3" />
              <div className="flex items-center gap-1">
                <Select value={startTime} onValueChange={setStartTime}>
                  <SelectTrigger className="border-none bg-transparent shadow-none text-xs font-bold w-[70px]"><SelectValue /></SelectTrigger>
                  <SelectContent className="rounded-xl">{HOURS.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                </Select>
                <ArrowRight className="h-3 w-3 text-zinc-300" />
                <Select value={endTime} onValueChange={setEndTime}>
                  <SelectTrigger className="border-none bg-transparent shadow-none text-xs font-bold w-[70px]"><SelectValue /></SelectTrigger>
                  <SelectContent className="rounded-xl">{HOURS.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* 2. COVER IMAGE */}
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Media Cover</Label>
            <div className={cn("relative h-44 w-full rounded-2xl border-2 border-dashed flex items-center justify-center overflow-hidden transition-all", coverImage ? "border-solid border-zinc-200" : "bg-zinc-50/50 border-zinc-100 hover:border-zinc-300")}>
              {coverImage ? (
                <>
                  <img src={coverImage} className="w-full h-full object-cover" alt="Cover" />
                  <button type="button" onClick={() => setCoverImage(null)} className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black"><X className="h-3 w-3" /></button>
                </>
              ) : (
                <label className="flex flex-col items-center gap-3 cursor-pointer">
                  <div className="p-3 bg-white rounded-xl shadow-sm border border-zinc-100"><ImageIcon className="h-5 w-5 text-zinc-400" /></div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase">Joindre une cover</span>
                  <input type="file" className="hidden" accept="image/*" onChange={e => handleFileChange(e, 'cover')} />
                </label>
              )}
            </div>
          </div>

          {/* 3. INFOS & TAGS */}
          <div className="space-y-4">
            <Input placeholder="Titre" value={title} onChange={e => setTitle(e.target.value)} className="h-12 border-zinc-200 rounded-xl text-sm font-semibold shadow-none bg-zinc-50/30" />
            <Textarea placeholder="Points abordés..." value={description} onChange={e => setDescription(e.target.value)} className="min-h-[100px] border-zinc-200 rounded-xl text-sm shadow-none bg-zinc-50/30 p-4" />
            
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-400" />
                <Input 
                  placeholder="Tag..." 
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  onKeyDown={addTag}
                  className="pl-8 h-8 w-28 border-zinc-200 bg-white rounded-full text-[10px] font-bold"
                />
              </div>
              {tags.map(tag => (
                <Badge key={tag} className="bg-zinc-100 text-zinc-600 border-none rounded-full px-3 py-1 text-[10px] font-bold flex items-center gap-1">
                  {tag}
                  <X className="h-2.5 w-2.5 cursor-pointer text-zinc-400 hover:text-black" onClick={() => setTags(tags.filter(t => t !== tag))} />
                </Badge>
              ))}
            </div>
          </div>

          {/* 4. LOCATION & CAPACITY */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Lieu</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <Input placeholder="Salle ou Lien" value={location} onChange={e => setLocation(e.target.value)} className="pl-9 h-11 rounded-xl border-zinc-200 bg-zinc-50/30 text-xs font-bold" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Places</Label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <Input type="number" placeholder="Illimité" value={capacity} onChange={e => setCapacity(e.target.value)} className="pl-9 h-11 rounded-xl border-zinc-200 bg-zinc-50/30 text-xs font-bold" />
              </div>
            </div>
          </div>

          {/* 5. AUTHOR */}
          <div className="space-y-4">
            <Label className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Intervenant</Label>
            <div className="p-5 rounded-2xl border border-zinc-100 bg-zinc-50/30 flex items-center gap-5">
              <div className="relative group cursor-pointer">
                <Avatar className="h-16 w-16 rounded-2xl border-2 border-white shadow-xl">
                  <AvatarImage src={authorImage || ""} className="object-cover" />
                  <AvatarFallback className="bg-zinc-200 rounded-2xl"><User className="h-6 w-6 text-zinc-400" /></AvatarFallback>
                </Avatar>
                <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-2xl flex items-center justify-center transition-all cursor-pointer">
                  <Camera className="h-5 w-5 text-white" />
                  <input type="file" className="hidden" accept="image/*" onChange={e => handleFileChange(e, 'author')} />
                </label>
              </div>
              <div className="flex-1 space-y-2">
                <Input placeholder="Nom complet" value={authorName} onChange={e => setAuthorName(e.target.value)} className="h-7 border-none bg-transparent p-0 text-sm font-bold shadow-none focus-visible:ring-0" />
                <Input placeholder="Poste (ex: CEO @ Studio)" value={authorJob} onChange={e => setAuthorJob(e.target.value)} className="h-5 border-none bg-transparent p-0 text-[11px] text-zinc-500 shadow-none focus-visible:ring-0" />
              </div>
            </div>
          </div>
        </form>

        <div className="p-8 border-t border-zinc-50 flex items-center gap-4 bg-white">
          <Button variant="ghost" onClick={() => setIsOpen(false)} className="text-[10px] font-black uppercase tracking-widest text-zinc-300">Annuler</Button>
          <Button onClick={onSubmit} disabled={isPending} className="flex-1 bg-black text-white h-12 rounded-2xl font-bold text-[11px] uppercase tracking-[0.15em] shadow-2xl transition-transform active:scale-95">
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Publier la conférence"}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}