"use client";

import { useActionState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { submitContactForm } from "./actions";

function ContactFormContent() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null);
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get("role") || "";

  return (
    <form action={formAction} className="space-y-6 max-w-2xl">
      {state?.ok === false && (
        <div className="p-4 bg-admara-wine/20 border border-admara-wine rounded-lg">
          <p className="font-body text-admara-ivory text-sm">{state.message}</p>
        </div>
      )}

      {state?.ok === true && (
        <div className="p-4 bg-admara-champagne/20 border border-admara-champagne rounded-lg">
          <p className="font-body text-admara-ivory text-sm">{state.message}</p>
        </div>
      )}

      <div>
        <label htmlFor="name" className="eyebrow block mb-2 text-admara-champagne">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          minLength={2}
          className="w-full px-4 py-3 bg-admara-soft-black border border-admara-wine/30 focus:border-admara-champagne text-admara-ivory font-body placeholder-admara-ivory/40 transition-colors"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="eyebrow block mb-2 text-admara-champagne">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 bg-admara-soft-black border border-admara-wine/30 focus:border-admara-champagne text-admara-ivory font-body placeholder-admara-ivory/40 transition-colors"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="role" className="eyebrow block mb-2 text-admara-champagne">
          What brings you here?
        </label>
        <select
          id="role"
          name="role"
          defaultValue={defaultRole}
          className="w-full px-4 py-3 bg-admara-soft-black border border-admara-wine/30 focus:border-admara-champagne text-admara-ivory font-body transition-colors"
        >
          <option value="">Select...</option>
          <option value="photographer">I'm a photographer</option>
          <option value="model">I'm a model / creator</option>
          <option value="brand">I represent a brand</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="eyebrow block mb-2 text-admara-champagne">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={12}
          rows={6}
          className="w-full px-4 py-3 bg-admara-soft-black border border-admara-wine/30 focus:border-admara-champagne text-admara-ivory font-body placeholder-admara-ivory/40 transition-colors resize-none"
          placeholder="Tell us about your project, your vision, and what you'd like to explore together."
        />
      </div>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only absolute -left-[9999px]"
        autoComplete="off"
      />

      <div>
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Sending..." : "Send"}
        </button>
      </div>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense
      fallback={
        <form className="space-y-6 max-w-2xl animate-pulse">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-admara-soft-black rounded" />
          ))}
        </form>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
