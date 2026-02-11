"use client"

import * as React from "react"
import { CalendarDays, MapPin, UsersRoundIcon } from "lucide-react"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Conference } from "@/app/generated/prisma/client";

interface ConferenceDrawerProps {
    conference: Conference,
    children: React.ReactNode,
    className?: string
}

export default function ConferenceDrawer({ conference, children, className }: ConferenceDrawerProps) {
    const progressValue = (conference.currentSubscribers / (conference.capacity || 1000)) * 100;
    const date = new Date(conference.startDate).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });

    const isFull = conference.capacity ? conference.currentSubscribers >= conference.capacity : false;
    return (
        <Drawer>
            <DrawerTrigger asChild>
                {children}
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full max-w-2xl px-4">
                <DrawerHeader className="text-left px-0">
                    <DrawerTitle className="text-2xl font-bold">{conference.title}</DrawerTitle>
                    <DrawerDescription className="text-base">{conference.description}</DrawerDescription>
                </DrawerHeader>

                <div className="py-6 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 border rounded-xl bg-muted/20">
                        <CalendarDays className="text-primary size-5" />
                        <div className="text-sm">
                        <p className="text-muted-foreground font-semibold uppercase text-[10px]">Date & Heure</p>
                        <p className="font-medium">{date}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border rounded-xl bg-muted/20">
                        <MapPin className="text-primary size-5" />
                        <div className="text-sm">
                        <p className="text-muted-foreground font-semibold uppercase text-[10px]">Localisation</p>
                        <p className="font-medium">{conference.location}</p>
                        </div>
                    </div>
                    </div>

                    <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium">
                            <UsersRoundIcon className="size-4" /> Places réservées
                        </span>
                        <span className="text-muted-foreground">{conference.currentSubscribers} / {conference.capacity || 'Aucune limite'}</span>
                    </div>
                    <Progress value={progressValue} className="h-2" />
                    {isFull && <p className="text-xs text-destructive font-medium text-right">Plus de places disponibles</p>}
                    </div>

                    <div className="flex items-center gap-4 p-4 rounded-xl border border-primary/20 bg-primary/5">
                    <Avatar className="h-10 w-10">
                        <AvatarImage src={conference.authorImage || ''} />
                        <AvatarFallback>{conference.authorName}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="text-sm font-bold">{conference.authorName}</p>
                        <p className="text-xs text-muted-foreground">{conference.authorJob}</p>
                    </div>
                    </div>
                </div>

                <DrawerFooter className="flex-row gap-3 px-0 pb-8">
                    <Button className="flex-1 h-12 text-base shadow-lg shadow-primary/20" disabled={isFull && !conference.isSubscribed}>
                    {conference.isSubscribed ? "Se désinscrire" : isFull ? "Complet" : "Participer à la conférence"}
                    </Button>
                    <DrawerClose asChild>
                    <Button variant="outline" className="h-12 px-8">Fermer</Button>
                    </DrawerClose>
                </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}