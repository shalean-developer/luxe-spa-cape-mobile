import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <h1>This page has checked out</h1>
      <p className="lead mt-5 max-w-prose">The link may be old, or the address mistyped. These should help.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/services" className="btn btn-primary">See treatments</Link>
        <Link href="/booking" className="btn btn-line">Book a visit</Link>
        <Link href="/" className="btn btn-line">Home</Link>
      </div>
    </section>
  );
}
