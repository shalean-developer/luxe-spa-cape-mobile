import { z } from "zod";
import { openingHours } from "@/content/business";
import { todayInCapeTown } from "./booking-date";

const text = (max: number) => z.string().trim().max(max);
const optional = (max: number) => text(max).optional().transform((v) => v || undefined);

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value;
}

/** Field names match the FaraiOS public bookings API. */
export const bookingSchema = z.object({
  customerName: text(120).min(2, "Please enter your full name."),
  customerEmail: z.string().trim().max(200).email("Please enter a valid email address, like name@example.com."),
  customerPhone: optional(30).refine((v) => !v || /^\+?[\d\s()-]{9,20}$/.test(v), "Please enter a valid phone number."),
  serviceId: text(100).min(1, "Please choose a treatment."),
  service: optional(160),
  bookingDate: z
    .string()
    .refine(isRealDate, "Please choose a date.")
    .refine((v) => !isRealDate(v) || v >= todayInCapeTown(), "Please choose today or a later date."),
  preferredTime: optional(5).refine((v) => !v || /^([01]\d|2[0-3]):[0-5]\d$/.test(v), "Please choose a valid time."),
  address: text(500).min(5, "Please enter the address for the visit, including the suburb."),
  notes: optional(2000),
  consentGiven: z.boolean().refine((v) => v, "Please tick the box so that we can contact you about this request."),
}).refine((b) => !b.preferredTime || !isRealDate(b.bookingDate) || startTimes(b.bookingDate).includes(b.preferredTime), {
  path: ["preferredTime"],
  message: "Please choose a start time within our opening hours.",
});

export const isSunday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay() === 0;

/** Half-hour start times within opening hours. The last start is an hour before closing. */
export function startTimes(date: string): string[] {
  const { open, close } = openingHours(Boolean(date) && isSunday(date));
  return Array.from({ length: (close - 1 - open) * 2 + 1 }, (_, i) => `${String(open + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
}

export type BookingInput = z.input<typeof bookingSchema>;
export type FieldErrors = Partial<Record<keyof BookingInput, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof BookingInput;
    out[key] ??= issue.message;
  }
  return out;
}

/** Only the id and name are used. Prices come from src/content/services.ts. */
export type ApiService = { id: string; name: string };
