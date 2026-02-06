import { auth } from "@/lib/auth"; // Ton fichier config au dessus
import { toNextJsHandler } from "better-auth/next-js";

export const { GET, POST } = toNextJsHandler(auth);