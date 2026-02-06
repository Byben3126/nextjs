"use server";

import { registerSchema, loginSchema } from "./schema";
import { authService } from "./services";
import { revalidatePath } from "next/cache";

export async function registerAction(rawData: unknown) {
  const validated = registerSchema.safeParse(rawData);
  
  if (!validated.success) {
    return { success: false, error: "Données invalides" };
  }

  try {
    await authService.register(validated.data);
    revalidatePath("/"); // ou vers la page dashboard
    return { success: true };
  } catch (e: any) {
    return { 
      success: false, 
      error: e.message || "Une erreur est survenue lors de l'inscription" 
    };
  }
}

export async function loginAction(rawData: unknown) {
  const validated = loginSchema.safeParse(rawData);
  
  if (!validated.success) {
    return { success: false, error: "Données invalides" };
  }

  try {
    await authService.login(validated.data);
    revalidatePath("/"); 
    return { success: true };
  } catch (e: any) {
    // Better Auth renvoie des erreurs précises, on les simplifie pour l'utilisateur
    return { 
      success: false, 
      error: "Email ou mot de passe incorrect" 
    };
  }
}