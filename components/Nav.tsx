import { nav } from "@/content/landing";

export function Nav() {
  return (
    <nav className="sticky top-0 z-10 hidden border-b border-rule bg-parchment/80 backdrop-blur md:block">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-display text-ink text-lg font-semibold tracking-[-0.01em]"
        >
          {nav.brand}
        </a>
        <a
          href={nav.connectAnchor}
          className="font-body text-muted hover:text-terracotta text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-[80ms]"
        >
          {nav.connectLabel}
        </a>
      </div>
    </nav>
  );
}
