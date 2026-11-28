"use server";

import { headers } from "next/headers";
import { NewsletterSchema, type NewsletterValues } from "@/lib/newsletter";
import { supabase } from "@/lib/supabase";
import { sendNewsletterConfirmationEmail } from "@/lib/email";
import { createRateLimiter } from "@/lib/rate-limit";

export type NewsletterActionState =
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const checkRateLimit = createRateLimiter(60_000, 5);

export async function subscribeNewsletter(
  values: NewsletterValues,
): Promise<NewsletterActionState> {
  const parsed = NewsletterSchema.safeParse(values);

  if (!parsed.success) {
    const emailError = parsed.error.flatten().fieldErrors.email?.[0];
    return {
      status: "error",
      message: emailError ?? "Enter a valid email address.",
    };
  }

  if (parsed.data.company) {
    // Honeypot tripped — pretend success, drop silently.
    return { status: "success", message: "You're on the list." };
  }

  const headerList = await headers();
  const rateLimitKey =
    headerList.get("x-forwarded-for") ?? headerList.get("x-real-ip") ?? "anonymous";

  if (!checkRateLimit(rateLimitKey)) {
    return {
      status: "error",
      message: "Too many attempts — please try again in a minute.",
    };
  }

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert({ email: parsed.data.email });

  if (error) {
    // 23505 = PostgreSQL unique_violation (subscriber already exists)
    if (error.code === "23505") {
      return { status: "success", message: "You're already on the list." };
    }

    console.error("Supabase newsletter insert error:", error);
    return {
      status: "error",
      message: "Could not subscribe right now. Please try again later.",
    };
  }

  sendNewsletterConfirmationEmail(parsed.data.email).catch((err) => {
    console.error("Background newsletter email dispatch error:", err);
  });

  return { status: "success", message: "You're on the list." };
}
