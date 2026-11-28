import { z } from "zod";

export const NewsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  // Honeypot — real users never fill this in; bots that autofill every field do.
  company: z.string().max(0).optional(),
});

export type NewsletterValues = z.infer<typeof NewsletterSchema>;
