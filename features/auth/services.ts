import { auth } from "@/lib/auth"; 
import { RegisterValues, LoginValues } from "./schema";

export const authService = {
  async register(data: RegisterValues) {
    // Better Auth s'occupe de créer l'utilisateur dans Prisma
    return await auth.api.signUpEmail({
      body: {
        email: data.email,
        password: data.password,
        name: data.name,
      },
    });
  },

  async login(data: LoginValues) {
    return await auth.api.signInEmail({
      body: {
        email: data.email,
        password: data.password,
        callbackURL: "/dashboard",
      },
    });
  },
};