"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { BookOpen, Clock } from "lucide-react";
import { CircleCheckIcon, UsersRoundIcon, LockKeyholeIcon } from 'lucide-react'
import ConferenceDrawer from "./ConferenceDrawer";

export type Conference = {
    title: string;
    tags: string[];
    id: string;
    description: string | null;
    location: string | null;
    capacity: number | null;
    startDate: Date;
    endDate: Date;
    authorName: string;
    authorJob: string | null;
    coverImage: string | null;
    authorImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    currentSubscribers: number;
}

interface ConferenceCardProps {
  conference: Conference,
  className?: string;
  maxSuscriber: number;
  isSubscribed: boolean;
}

export default function ConferenceCard({
  conference,
  className,
}: ConferenceCardProps) {

  const date = new Date(conference.startDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const isFull = conference.capacity ? conference.currentSubscribers >= conference.capacity : false;
  const isSubscribed = !!conference.isSubscribed;

  const getBadgeContent = function() {
    if (isSubscribed) {
        return (
          <Badge className="absolute top-3 right-3">
            <CircleCheckIcon className='size-3'/>
            Inscris
          </Badge>
        )
    } else if (isFull) {
        return (
          <Badge className="absolute top-3 right-3">
            <LockKeyholeIcon className='size-3'/>
            Complet
          </Badge>
        )
    } else {
      return (
        <Badge className="absolute top-3 right-3">
          <UsersRoundIcon className='size-3'/>
          {conference.currentSubscribers}/{conference.capacity} participants
        </Badge>
      )
    }
  }
  return (
    <ConferenceDrawer conference={conference} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn("w-full min-w-[250px]", className)}
      >
        <Card className="group relative h-full p-0 gap-0 overflow-hidden rounded-xl border-border/50 bg-card/30 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10">
          {/* Image Section */}
          <div className="relative aspect-[16/7] overflow-hidden">
            <motion.img
              src={conference.coverImage || `https://source.unsplash.com/random/800x450?sig=${conference.id}`}
              alt={conference.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

            <div className="absolute bottom-3 left-3 flex gap-2">
              {conference.tags?.map((tag, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-background/50 backdrop-blur-sm hover:bg-background/80"
                >
                  {tag}
                </Badge>
              ))}
            </div>

            {getBadgeContent()}

            {/* Hover Overlay Action */}
            <div className="absolute inset-0 flex items-center justify-center bg-background/20 backdrop-blur-[2px] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-medium text-primary-foreground shadow-lg shadow-primary/25"
              >
                <BookOpen className="h-4 w-4" />
                En savoir plus
              </motion.button>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col gap-3 p-4">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
                {conference.title}
              </h3>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {conference.description || "Aucune description disponible."}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-border/50 pt-4">
              <div className="flex items-center gap-2">
                <Avatar className="h-7 w-7 border border-border/50">
                  <AvatarImage src={conference.authorImage || ''} alt={conference.authorName} />
                  <AvatarFallback>{conference.authorName}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-xs">
                  <span className="font-medium text-foreground">
                    {conference.authorName}
                  </span>
                  <span className="text-muted-foreground">{conference.authorJob}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{date}</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </ConferenceDrawer>
  );
}