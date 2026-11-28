// Shared lead validation and client submit helper for the website forms.
// Used by the homepage brief (components/Contact.jsx), the /custom-order wizard
// and the server route at app/api/contact/route.js.
import { z } from 'zod';

export const SUPPORT_EMAIL = 'support@softdevin.com';

export const nameSchema = z
  .string()
  .trim()
  .min(2, 'Name must be at least 2 characters')
  .max(100, 'Name must be 100 characters or fewer');

export const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .max(254, 'Email must be 254 characters or fewer')
  .pipe(z.email('Enter a valid email address'));

const optionalText = (max, label) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer`)
    .optional();

// Honeypot: real users never see or fill this field.
const honeypot = z.string().max(0, 'Leave this field empty').optional();

export const leadSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  phone: optionalText(40, 'Phone'),
  company: optionalText(100, 'Company'),
  service: optionalText(100, 'Service'),
  projectType: optionalText(100, 'Project type'),
  budget: optionalText(100, 'Budget'),
  timeline: optionalText(100, 'Timeline'),
  message: optionalText(5000, 'Message'),
  source: z.enum(['home', 'custom-order']),
  website: honeypot,
});

// Fields the homepage "Send a quick brief" form collects (source is added on submit).
export const briefSchema = leadSchema.pick({
  name: true,
  email: true,
  phone: true,
  service: true,
  message: true,
  website: true,
});

/**
 * POST a lead to /api/contact.
 * Resolves to { ok, error } and never throws.
 */
export async function submitLead(data) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const payload = await res.json().catch(() => null);
    if (res.ok && payload?.ok) return { ok: true, error: null };
    return {
      ok: false,
      error: payload?.error || `Something went wrong. Please try again or email ${SUPPORT_EMAIL}.`,
    };
  } catch {
    return {
      ok: false,
      error: `We could not reach the server. Please try again or email ${SUPPORT_EMAIL}.`,
    };
  }
}
