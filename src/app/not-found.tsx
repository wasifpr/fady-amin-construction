import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-brand-canvas px-6 py-28 text-center atelier-rails">
      <div className="max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-brand-bronze">
          ERROR / 404
        </p>
        <h1 className="mt-4 font-serif text-5xl sm:text-6xl font-light tracking-[-0.02em] text-brand-ink">
          Page <span className="italic">not found</span>
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-brand-muted">
          The project or page you are looking for could not be located in our archive.
        </p>
        <Link
          href="/"
          className="mt-9 inline-block rounded-full bg-brand-ink px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-canvas transition-colors hover:bg-brand-bronze"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
