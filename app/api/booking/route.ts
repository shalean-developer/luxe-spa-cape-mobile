import { NextResponse } from "next/server";
import { bookingSchema, fieldErrors, type ApiService } from "@/lib/booking";
import { getFaraiosPublicBookingsUrl, getFaraiosPublicServicesUrl } from "@/lib/faraios";

const TIMEOUT_MS = 12_000;
const MAX_BODY_BYTES = 16_000;

// Light, per-instance brake on repeated submissions. Not a substitute for
// limits at the platform edge or in FaraiOS.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 8;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  if (recent.size > 5000) recent.clear();
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

const fail = (error: string, status: number, extra: object = {}) => NextResponse.json({ ok: false, error, ...extra }, { status });

/** Logs the cause only. Never log customer details. */
function report(step: string, cause: unknown) {
  console.error(`[booking] ${step}:`, cause instanceof Error ? `${cause.name}: ${cause.message}` : cause);
}

export async function GET() {
  try {
    const response = await fetch(getFaraiosPublicServicesUrl(), { next: { revalidate: 60 }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    const data = await response.json();
    if (!response.ok || !data?.ok || !Array.isArray(data.services)) {
      report("services rejected", `HTTP ${response.status}`);
      return fail("The treatment list is unavailable right now.", 502);
    }
    const services = (data.services as ApiService[])
      .filter((s) => s?.id && s?.name)
      .map(({ id, name, description, basePriceCents, durationMinutes }) => ({ id, name, description, basePriceCents, durationMinutes }));
    return NextResponse.json({ ok: true, services });
  } catch (error) {
    report("services failed", error);
    return fail("The treatment list is unavailable right now.", 502);
  }
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail("That request is too long. Please shorten your notes.", 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return fail("That request could not be read.", 400);
  }

  // Hidden field that people never see. Anything in it is a bot.
  if (body.website) return fail("That request could not be accepted.", 400);

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) return fail("Please check the highlighted fields.", 422, { fields: fieldErrors(parsed.error) });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return fail("Too many requests. Please wait a few minutes, or contact us on WhatsApp.", 429);

  try {
    const response = await fetch(getFaraiosPublicBookingsUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...parsed.data, sourceWebsite: request.headers.get("referer") ?? new URL("/booking", request.url).toString() }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const data = await response.json().catch(() => null);
    // Success is reported only when the booking system says it saved the request.
    if (!response.ok || !data?.ok) {
      report("submission rejected", `HTTP ${response.status}`);
      return fail("Your request was not saved.", response.ok || response.status >= 500 ? 502 : response.status);
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    report("submission failed", error);
    // After a timeout the request may or may not have been stored.
    const uncertain = error instanceof Error && error.name === "TimeoutError";
    return fail(uncertain ? "We could not tell whether your request was saved. Please check with us before sending it again." : "Your request was not saved.", uncertain ? 504 : 502);
  }
}
