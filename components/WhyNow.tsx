import { whyNow } from "@/content/landing";

export function WhyNow() {
  return (
    <section id="why-now" className="bg-parchment-2">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {whyNow.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold leading-[1.3] md:text-[28px]">
          {whyNow.heading}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {whyNow.cards.map((card) => (
            <div
              key={card.kicker}
              className="border-l-2 border-terracotta bg-parchment p-6"
            >
              <div className="font-body text-terracotta text-[11px] font-semibold uppercase tracking-[0.15em]">
                {card.kicker}
              </div>
              <p className="font-body text-body mt-2 text-[14px] leading-[1.6]">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        <p className="font-body text-muted mt-10 max-w-[640px] text-[15px] italic leading-[1.6]">
          {whyNow.closer}
        </p>
      </div>
    </section>
  );
}
