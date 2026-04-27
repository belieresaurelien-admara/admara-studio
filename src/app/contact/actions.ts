"use server";

import { z } from "zod";
import { headers } from "next/headers";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["model", "photographer", "brand", "other", ""]),
  message: z.string().min(12, "Message must be at least 12 characters"),
  website: z.string().max(0, "Honeypot field must be empty"),
});

interface RateLimitEntry {
  count: number;
  reset: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();

async function getClientIP(): Promise<string> {
  const headersList = await headers();
  const forwarded = headersList.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return headersList.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.reset < now) {
    rateLimitMap.set(ip, { count: 1, reset: now + 3600000 });
    return true;
  }

  if (entry.count >= 12) {
    return false;
  }

  entry.count++;
  return true;
}

export async function submitContactForm(
  _prevState: unknown,
  formData: FormData
) {
  try {
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      role: formData.get("role"),
      message: formData.get("message"),
      website: formData.get("website"),
    };

    const parsed = contactSchema.safeParse(data);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0];
      return {
        ok: false,
        message: firstError?.message || "Validation error",
      };
    }

    if (parsed.data.website !== "") {
      return { ok: true, message: "Thank you. We will be in touch." };
    }

    const clientIP = await getClientIP();

    if (!checkRateLimit(clientIP)) {
      return {
        ok: false,
        message: "Too many requests. Please try again later.",
      };
    }

    console.log("[admara] contact request", parsed.data);

    return {
      ok: true,
      message: "Thank you for reaching out. We will be in touch shortly.",
    };
  } catch (error) {
    console.error("[admara] contact form error", error);
    return {
      ok: false,
      message: "An error occurred. Please try again.",
    };
  }
}
