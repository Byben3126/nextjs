import { z } from "zod";

const ConferenceSchema = z.object({
  title: z.string().min(3, "Le titre est trop court"),
  description: z.string().optional(),
  location: z.string().optional(),
  capacity: z.number().int().positive().optional(),
  startDate: z.date().refine(val => val !== null, { message: "La date est requise" }),
  endDate:  z.date().refine(val => val !== null, { message: "La date est requise" }),
  authorName: z.string().min(2, "Le nom de l'auteur est requis"),
  authorJob: z.string().optional(),
  tags: z.array(z.string()),
  coverImage: z.string().optional(),
  authorImage: z.string().optional(),
});

export default ConferenceSchema;