import * as z from "zod";

// Ce schéma définit la structure de données attendue
export const testFormSchema = z.object({
  email: z
    .string()
    .min(1, { message: "L'email est requis" })
    .email({ message: "Format d'email invalide" }),
  
  name: z
    .string()
    .min(2, { message: "Le nom doit contenir au moins 2 caractères" })
    .optional()
    .or(z.literal("")), // Permet de gérer les chaînes vides du formulaire
});

// Optionnel : extraire le type TypeScript à partir du schéma Zod
export type TestFormValues = z.infer<typeof testFormSchema>;