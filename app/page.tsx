export default function Page() {
  return (
    <main className="mx-auto max-w-[1100px] px-6 py-24">
      <div
        className="font-devanagari text-terracotta italic"
        style={{ fontSize: 14, letterSpacing: "0.04em" }}
      >
        ऐतिहासिक · AItihasika
      </div>
      <h1 className="font-display text-ink mt-4 text-5xl font-semibold leading-[1.12] tracking-[-0.015em]">
        Step into history.
      </h1>
      <p className="font-body text-body mt-4 max-w-prose text-base leading-relaxed">
        Theme smoke test. If you see Devanagari in terracotta, a serif headline
        in dark ink, and a parchment background, the theme is wired.
      </p>
      <div className="mt-6 inline-block bg-terracotta px-5 py-2 text-cream text-xs font-semibold uppercase tracking-[0.1em]">
        Primary button
      </div>
    </main>
  );
}
