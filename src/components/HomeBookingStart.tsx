"use client";

import { useEffect, useState } from "react";
import { CATEGORIES } from "@/content/services";
import { todayInCapeTown } from "@/lib/booking-date";

/** A plain GET form, so it works before JavaScript loads. */
export function HomeBookingStart() {
  const [min, setMin] = useState<string>();
  useEffect(() => setMin(todayInCapeTown()), []);
  return (
    <form action="/booking" method="get" className="mt-8 grid max-w-[36rem] gap-4 min-[360px]:grid-cols-2">
      <div>
        <label htmlFor="start-treatment" className="label">Treatment</label>
        <select id="start-treatment" name="treatment" className="field" defaultValue="">
          <option value="">Not sure yet</option>
          {CATEGORIES.map((c) => (
            <optgroup key={c.slug} label={c.name}>
              {c.treatments.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="start-date" className="label">Preferred date</label>
        <input id="start-date" name="date" type="date" min={min} className="field" />
      </div>
      <button className="btn btn-primary min-[360px]:col-span-2">Start your booking</button>
    </form>
  );
}
