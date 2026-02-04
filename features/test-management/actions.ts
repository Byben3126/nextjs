"use server"

import { revalidatePath } from "next/cache";
import { testService } from "./services";
import { testFormSchema } from "./schema";

export async function createTestAction(rawData: unknown) {
  // 1. Validation de type avec Zod
  const validated = testFormSchema.safeParse(rawData);
  if (!validated.success) return { error: "Données invalides" };

  try {
    // 2. Appel au service métier
    await testService.create(validated.data);
    
    // 3. Revalidation
    revalidatePath("/test");
    return { success: true };
  } catch (e) {
    return { error: "Erreur base de données" };
  }
}