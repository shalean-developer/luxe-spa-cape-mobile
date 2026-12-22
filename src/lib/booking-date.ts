/** Today in Cape Town as YYYY-MM-DD, whatever the time zone of the device or server. */
export function todayInCapeTown(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}
