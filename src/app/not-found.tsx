import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#0A0A0A] px-6 py-28 text-center atelier-rails">
      <div className="max-w-lg">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C9A962]">
          ERROR / 404
        </p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-light text-[#F5F3EE]">
          Page <span className="italic text-[#C9A962]">not found</span>
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-[#9A9A95]">
          The project or page you are looking for could not be located in our archive.
        </p>
        <Link
          href="/"
          className="mt-9 inline-block rounded-full bg-[#C9A962] px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors hover:bg-[#F5F3EE]"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
