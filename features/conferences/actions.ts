"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import ConferenceSchema from "./shemas";
import { z } from "zod";

export async function createConferenceAction(formData: z.infer<typeof ConferenceSchema>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("Non autorisé");

  try {
    const conference = await prisma.conference.create({
      data: {
        ...formData,
        userId: session.user.id,
      },
    });

    revalidatePath("/dashboard/conferences");
    return { success: true, id: conference.id };
  } catch (error) {
    console.error("Prisma Error:", error);
    return { success: false, error: "Erreur lors de la création" };
  }
}