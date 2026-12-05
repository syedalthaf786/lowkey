import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[100dvh] bg-[var(--cream-2)] px-4 py-12 text-[var(--ink)] grid place-items-center">
      <section className="w-full max-w-2xl rounded-[28px] border border-[var(--line)] bg-white px-6 py-12 text-center shadow-lg sm:px-12">
        <p className="text-[11px] font-black tracking-[0.24em] text-[var(--gold)]">
          LOWKEY • PAGE NOT FOUND
        </p>
        <p className="mt-5 font-black leading-none tracking-tight text-[var(--maroon)] text-7xl sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-black sm:text-3xl">
          This page took a little detour.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          The link may be outdated or the page may have moved. Let’s get you
          back to the glow.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[var(--maroon)] px-6 py-3 font-bold text-white transition-colors hover:bg-[var(--maroon-2)]"
          >
            Back to home
          </Link>
          <Link
            href="/#products"
            className="rounded-full border-2 border-[var(--maroon)] px-6 py-3 font-bold text-[var(--maroon)] transition-colors hover:bg-[var(--cream-2)]"
          >
            Explore skincare
          </Link>
        </div>
      </section>
    </main>
  );
}
