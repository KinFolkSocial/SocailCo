"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { NewsletterSchema, type NewsletterValues } from "@/lib/newsletter";
import { subscribeNewsletter } from "@/app/actions/newsletter";

/**
 * Footer newsletter signup wired to Supabase + Hostinger SMTP via Server Action.
 */
export function NewsletterForm() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterValues>({ resolver: zodResolver(NewsletterSchema) });

  const onSubmit = async (data: NewsletterValues) => {
    if (data.company) return; // honeypot tripped — silently drop
    setServerError(null);

    const result = await subscribeNewsletter(data);
    if (result.status === "error") {
      setServerError(result.message);
      return;
    }

    setSuccessMessage(result.message);
    reset();
  };

  if (successMessage) {
    return <p className="font-body text-body text-amber">{successMessage}</p>;
  }

  const errorMessage = errors.email?.message ?? serverError;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          placeholder="you@example.com"
          className="w-full border-b border-smoke bg-transparent py-2 font-body text-body text-bone outline-none placeholder:text-smoke focus:border-amber"
          aria-invalid={Boolean(errorMessage)}
          aria-describedby={errorMessage ? "newsletter-email-error" : undefined}
          {...register("email")}
        />
        <div aria-hidden="true" className="h-0 w-0 overflow-hidden opacity-0">
          <label htmlFor="newsletter-company">Company</label>
          <input
            id="newsletter-company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("company")}
          />
        </div>
        {errorMessage && (
          <p id="newsletter-email-error" role="alert" className="mt-1 font-body text-sm text-clay">
            {errorMessage}
          </p>
        )}
      </div>
      <Button type="submit" variant="secondary" disabled={isSubmitting}>
        {isSubmitting ? "Sending..." : "Sign up"}
      </Button>
    </form>
  );
}
