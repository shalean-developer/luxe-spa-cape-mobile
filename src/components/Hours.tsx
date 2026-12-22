import { BUSINESS } from "@/content/business";

export const Hours = () => BUSINESS.hours.map((h) => <span key={h} className="block">{h}</span>);
