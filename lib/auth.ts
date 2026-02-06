import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma"; // Utilise ton singleton corrigé pour Postgres

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  // Ajoute ici tes stratégies (email, google, etc.)
  emailAndPassword: {  
    enabled: true 
  }
});