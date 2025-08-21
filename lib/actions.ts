"use server";

import { signIn, signOut } from "@/auth";
import { z } from "zod";
import prisma from "./prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";

const SignUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signUpAction(prevState: any, formData: FormData) {
  const validatedFields = SignUpSchema.safeParse(
    Object.fromEntries(formData.entries())
  );

  if (!validatedFields.success) {
    return { error: "Invalid fields!" };
  }

  const { email, password } = validatedFields.data;
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
  } catch (error) {
    return { error: "Email already exists." };
  }

  // Automatically sign in the user after successful sign-up
  try {
    await signIn("credentials", { email, password, redirectTo: "/dashboard" });
  } catch (error) {
     if (error instanceof AuthError) {
      return { error: "Sign in after sign up failed." };
    }
    throw error;
  }
}


export async function signInAction(prevState: any, formData: FormData) {
  try {
    await signIn("credentials", {
      ...Object.fromEntries(formData.entries()),
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid credentials." };
        default:
          return { error: "Something went wrong." };
      }
    }
    throw error;
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
