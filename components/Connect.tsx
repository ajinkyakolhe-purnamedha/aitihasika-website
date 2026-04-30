import { connect } from "@/content/landing";
import { Button } from "@/components/ui/Button";

export function Connect() {
  return (
    <section id="connect" className="bg-sand">
      <div className="mx-auto max-w-[820px] px-6 py-24 text-center md:py-32">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {connect.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 text-3xl font-semibold italic leading-[1.2] md:text-[36px]">
          {connect.heading}
        </h2>
        <p className="font-body text-body mx-auto mt-5 max-w-[560px] text-[15px] leading-[1.6]">
          {connect.subhead}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href={connect.primaryCta.href} variant="primary">
            {connect.primaryCta.label}
          </Button>
          <Button href={connect.ghostCta.href} variant="ghost">
            {connect.ghostCta.label}
          </Button>
        </div>

        <div className="mt-20 font-body text-whisper text-[10px] uppercase tracking-[0.2em]">
          {connect.footer}
        </div>
      </div>
    </section>
  );
}
