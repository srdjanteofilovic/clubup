import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import type { Provider } from "next-auth/providers";
import { supabaseAdmin } from "@/app/_lib/supabase/admin";
import { LoginSchema } from "../schema";
import getUserDb from "./supabase/get-user";
import { verifyPassword } from "../utils/password";

const providers: Provider[] = [
  Credentials({
    credentials: {
      email: {},
      password: {},
    },
    authorize: async (credentials) => {
      let user = null;

      const { email, password } = await LoginSchema.parseAsync(credentials);

      user = await getUserDb(email);

      if (!user || !user.password_hash) {
        return null;
      }

      const isValid = await verifyPassword(user.password_hash, password);

      if (isValid === false) {
        console.log("Ne uspjesna prijava");
        return null;
      }

      return {
        id: user.id,
        email: user.email,
      };
    },
  }),

  Google({
    clientId: process.env.AUTH_GOOGLE_ID,
    clientSecret: process.env.AUTH_GOOGLE_SECRET,
  }),
];

export const providerMap = [{ id: "google", name: "Google" }];

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers,

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") {
        return true;
      }

      if (!user.email) {
        return false;
      }

      const { data: existingProfile, error: findError } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .eq("email", user.email)
        .maybeSingle();

      if (findError) {
        console.error("Profile lookup failed:", findError);
        return false;
      }

      if (existingProfile) {
        return true;
      }

      const nameParts = (user.name ?? "").trim().split(/\s+/);
      const firstName = nameParts.shift() || "";
      const lastName = nameParts.join(" ");

      const { error: insertError } = await supabaseAdmin
        .from("profiles")
        .insert({
          email: user.email,
          first_name: firstName,
          last_name: lastName,
          role: "manager",
          password_hash: null,
        });

      if (insertError) {
        console.error("Profile creation failed:", insertError);
        return false;
      }

      return true;
    },

    async jwt({ token, user }) {
      if (user?.email) {
        const { data: profile, error } = await supabaseAdmin
          .from("profiles")
          .select("id")
          .eq("email", user.email)
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (profile) {
          token.profileId = profile.id;
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user && typeof token.profileId === "string") {
        session.user.profileId = token.profileId;
      }

      return session;
    },
  },
});
