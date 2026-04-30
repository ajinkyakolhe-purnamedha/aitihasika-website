import { hero } from "@/content/landing";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="top"
      className="border-l-[3px] border-terracotta bg-parchment"
    >
      <div className="mx-auto max-w-[1100px] px-6 py-24 md:py-32">
        <div
          className="font-devanagari text-terracotta italic"
          style={{ fontSize: 14, letterSpacing: "0.04em" }}
        >
          {hero.kicker}
        </div>

        <h1 className="font-display text-ink mt-5 text-[40px] font-semibold leading-[1.12] tracking-[-0.015em] md:text-[56px]">
          {hero.headlineLine1}
          <br />
          <span className="italic text-terracotta font-medium">
            {hero.headlineLine2a} {hero.headlineLine2b}
          </span>
        </h1>

        <p className="font-body text-body mt-6 max-w-[600px] text-[15px] leading-[1.6] md:text-base">
          {hero.subhead}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href={hero.primaryCta.href} variant="primary">
            {hero.primaryCta.label}
          </Button>
          <a
            href={hero.secondaryCta.href}
            className="font-body text-whisper text-xs tracking-[0.05em] hover:text-terracotta transition-colors duration-[80ms]"
          >
            {hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
