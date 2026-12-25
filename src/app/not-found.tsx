import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-brand-paper px-6 py-24 text-center">
      <div className="max-w-lg">
        <p className="font-mono text-sm font-bold tracking-widest text-brand-amber">
          404
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-brand-charcoal">
          Page Not Found
        </h1>
        <p className="mt-4 text-base text-brand-muted">
          The project or page you are looking for could not be found.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-brand-charcoal px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-amber hover:text-brand-charcoal"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
