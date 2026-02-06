"use client";

import * as React from "react";
import { 
  Ticket, CreditCard, ShieldCheck, 
  ArrowLeft, ChevronRight, Zap, Star 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans antialiased">
      {/* HEADER NAVIGATION */}
      <header className="px-8 py-6 border-b border-zinc-100 flex justify-between items-center">
        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-black transition-colors">
          <ArrowLeft className="h-3 w-3" /> Retour
        </button>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 bg-black rounded-full animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Paiement Sécurisé</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 p-8 lg:p-16">
        
        {/* COLONNE GAUCHE : FORMULAIRE */}
        <div className="space-y-12">
          <section className="space-y-6">
            <div className="space-y-1">
              <h1 className="text-3xl font-medium tracking-tighter">Finaliser la réservation</h1>
              <p className="text-zinc-500 text-sm font-medium">Complétez vos informations pour recevoir votre pass digital.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-tight text-zinc-400">Prénom</Label>
                <Input placeholder="Jean" className="h-12 border-zinc-300 rounded-lg focus-visible:ring-black shadow-none" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-tight text-zinc-400">Nom</Label>
                <Input placeholder="Dupont" className="h-12 border-zinc-300 rounded-lg focus-visible:ring-black shadow-none" />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-tight text-zinc-400">Adresse Email</Label>
              <Input type="email" placeholder="jean@exemple.com" className="h-12 border-zinc-300 rounded-lg focus-visible:ring-black shadow-none" />
            </div>
          </section>

          <section className="space-y-6">
            <div className="flex items-center gap-4">
               <Label className="text-[10px] font-black uppercase tracking-widest text-black">Informations de paiement</Label>
               <Separator className="flex-1 bg-zinc-100" />
            </div>
            
            <div className="p-6 border border-zinc-900 rounded-2xl space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-tight">Numéro de carte</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <Input placeholder="0000 0000 0000 0000" className="pl-10 h-12 border-zinc-200 rounded-lg focus-visible:ring-black shadow-none font-mono" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-tight">Expiration</Label>
                  <Input placeholder="MM/YY" className="h-12 border-zinc-200 rounded-lg focus-visible:ring-black shadow-none font-mono text-center" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-tight">CVC</Label>
                  <Input placeholder="123" className="h-12 border-zinc-200 rounded-lg focus-visible:ring-black shadow-none font-mono text-center" />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* COLONNE DROITE : RÉCAPITULATIF FLOTTANT */}
        <aside className="relative">
          <div className="sticky top-12 p-8 rounded-3xl bg-zinc-50 border border-zinc-100 space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold tracking-tight">Full Access Pass</h3>
                  <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 border-none text-[9px] font-bold uppercase px-2 py-0">Early Bird</Badge>
                </div>
                <span className="text-xl font-medium tracking-tighter">149,00 €</span>
              </div>
              
              <ul className="space-y-3">
                {[
                  "Accès à toutes les conférences",
                  "Ateliers interactifs (Workshops)",
                  "Networking & After-party",
                  "Replay vidéo à vie"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs font-medium text-zinc-600">
                    <Star className="h-3 w-3 text-black fill-black" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Separator className="bg-zinc-200" />

            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold uppercase tracking-tight">
                <span className="text-zinc-400">Sous-total</span>
                <span>149,00 €</span>
              </div>
              <div className="flex justify-between text-xs font-bold uppercase tracking-tight text-emerald-600">
                <span>Frais de service</span>
                <span>OFFERT</span>
              </div>
              <Separator className="bg-zinc-200" />
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Total à payer</span>
                <span className="text-3xl font-medium tracking-tighter">149,00 €</span>
              </div>
            </div>

            <Button className="w-full h-14 bg-black text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-black/20 hover:scale-[1.02] active:scale-95 transition-all">
              Confirmer le paiement
            </Button>

            <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">
              <ShieldCheck className="h-3 w-3" />
              Garantie satisfait ou remboursé sous 14j
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </span>
  );
}