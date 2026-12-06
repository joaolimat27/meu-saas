import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL || "https://meu-saas-d1cw.vercel.app",
  trustedOrigins: [
    "https://meu-saas-d1cw.vercel.app",
    "http://localhost:3000",
  ],
  database: drizzleAdapter(db, { provider: "sqlite", schema }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      plan: { type: "string", defaultValue: "free", input: false },
    },
  },
});
