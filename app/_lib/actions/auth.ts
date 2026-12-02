"use server";

import { signIn } from "@/app/_lib/auth";
import { signOut } from "@/app/_lib/auth";

export async function signInWithGoogle() {
  await signIn("google", {
    redirectTo: "/dashboard",
  });
}

export async function signInWithCredentials(email: string, password: string) {
  await signIn("credentials", {
    email,
    password,
    redirectTo: "/dashboard",
  });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}
