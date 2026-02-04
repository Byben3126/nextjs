import { PrismaClient } from '../app/generated/prisma/client'

const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined
}

// Pour SQLite, on instancie directement. 
// On utilise "as any" pour contourner la rigidité du typage 
// du constructeur généré dans votre dossier custom.
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({} as any)

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma