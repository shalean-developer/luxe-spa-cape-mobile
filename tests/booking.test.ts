import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "../app/api/booking/route";
import { bookingSchema, startTimes } from "@/lib/booking";
import { todayInCapeTown } from "@/lib/booking-date";

const valid = { customerName: "Test Person", customerEmail: "test@example.com", customerPhone: "", serviceId: "svc-1", service: "Swedish Massage", bookingDate: "2099-01-15", preferredTime: "10:30", address: "1 Test Road, Sea Point", notes: "", consentGiven: true };
let ip = 0;
const post = (body: unknown, headers = {}) => POST(new Request("http://localhost/api/booking", { method: "POST", headers: { "x-forwarded-for": `10.0.0.${++ip}`, ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) }));
const upstream = (status: number, body: unknown) => vi.fn(async () => new Response(typeof body === "string" ? body : JSON.stringify(body), { status }));

beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}));
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("booking validation", () => {
  it.each([
    ["customerEmail", "nope"], ["customerName", " "], ["serviceId", ""], ["bookingDate", "2020-01-01"], ["bookingDate", "2099-02-31"], ["bookingDate", ""],
    ["preferredTime", "25:00"], ["address", ""], ["customerPhone", "abc"], ["consentGiven", false],
  ])("rejects a bad %s", (field, value) => {
    const r = bookingSchema.safeParse({ ...valid, [field]: value });
    expect(r.success).toBe(false);
    expect(r.error!.issues[0].path[0]).toBe(field);
  });
  it("accepts today in Cape Town, even when it is still yesterday in UTC", () => {
    expect(todayInCapeTown(new Date("2026-12-21T22:30:00Z"))).toBe("2026-12-22");
    expect(bookingSchema.safeParse({ ...valid, bookingDate: todayInCapeTown() }).success).toBe(true);
  });
});

describe("start times", () => {
  it("follow opening hours", () => {
    const [sat, sun] = [startTimes("2027-01-09"), startTimes("2027-01-10")];
    expect([sat[0], sat.at(-1)]).toEqual(["09:00", "19:00"]);
    expect([sun[0], sun.at(-1)]).toEqual(["10:00", "17:00"]);
    expect(bookingSchema.safeParse({ ...valid, bookingDate: "2099-01-04", preferredTime: "19:00" }).success).toBe(false);
  });
});

describe("POST /api/booking", () => {
  it("sends the fields FaraiOS expects and reports success once it is saved", async () => {
    const f = upstream(200, { ok: true });
    vi.stubGlobal("fetch", f);
    const r = await post({ ...valid, admin: true });
    expect(r.status).toBe(200);
    const [url, init] = f.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toMatch(/\/api\/public\/business\/[\w-]+\/bookings$/);
    const sent = JSON.parse(init.body as string);
    expect(sent).toMatchObject({ customerName: "Test Person", serviceId: "svc-1", service: "Swedish Massage", bookingDate: "2099-01-15", preferredTime: "10:30", consentGiven: true });
    expect(sent.sourceWebsite).toBeTruthy();
    expect(sent).not.toHaveProperty("admin");
  });
  it.each([[200, { ok: false }], [200, "<html>"], [500, { ok: true }], [409, { ok: false }]])("never reports success for upstream %s %j", async (status, body) => {
    vi.stubGlobal("fetch", upstream(status, body));
    const r = await post(valid);
    expect(r.ok).toBe(false);
    expect((await r.json()).ok).toBe(false);
  });
  it("says so when a timeout leaves the outcome unknown", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new DOMException("t", "TimeoutError"); }));
    const r = await post(valid);
    expect(r.status).toBe(504);
    expect((await r.json()).error).toMatch(/could not tell/);
  });
  it("blocks bots, bad JSON, oversized and invalid bodies without calling FaraiOS", async () => {
    const f = upstream(200, { ok: true });
    vi.stubGlobal("fetch", f);
    expect((await post({ ...valid, website: "spam" })).status).toBe(400);
    expect((await post("{")).status).toBe(400);
    expect((await post({ ...valid, notes: "x".repeat(20_000) })).status).toBe(413);
    const bad = await post({ ...valid, customerEmail: "x" });
    expect(bad.status).toBe(422);
    expect((await bad.json()).fields.customerEmail).toMatch(/email/);
    expect(f).not.toHaveBeenCalled();
  });
  it("limits repeated submissions from one address", async () => {
    vi.stubGlobal("fetch", upstream(200, { ok: true }));
    let last = 0;
    for (let i = 0; i < 9; i++) last = (await post(valid, { "x-forwarded-for": "10.9.9.9" })).status;
    expect(last).toBe(429);
  });
  it("does not write customer details to the log", async () => {
    vi.stubGlobal("fetch", upstream(500, {}));
    await post(valid);
    const logged = JSON.stringify(vi.mocked(console.error).mock.calls);
    expect(logged).toContain("HTTP 500");
    expect(logged).not.toContain("test@example.com");
  });
});

describe("GET /api/booking", () => {
  it("returns only public service fields", async () => {
    vi.stubGlobal("fetch", upstream(200, { ok: true, services: [{ id: "1", name: "Swedish Massage", basePriceCents: 45000, internal: "x" }, { id: "", name: "Broken" }] }));
    const data = await (await GET()).json();
    expect(data.services).toHaveLength(1);
    expect(data.services[0]).toEqual({ id: "1", name: "Swedish Massage" });
  });
  it("reports an outage", async () => {
    vi.stubGlobal("fetch", upstream(503, "down"));
    expect((await GET()).status).toBe(502);
  });
});
