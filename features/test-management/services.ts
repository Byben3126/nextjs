import prisma from "@/lib/prisma"

export const testService = {
  async getAll() {
    return await prisma.test.findMany();
  },
  async create(data: { email: string; name?: string | null }) {
    return await prisma.test.create({ data });
  }
};