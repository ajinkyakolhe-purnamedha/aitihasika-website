import Image from "next/image";
import { productGlimpse } from "@/content/landing";

export function ProductGlimpse() {
  return (
    <section className="bg-parchment">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {productGlimpse.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold leading-[1.3] md:text-[28px]">
          {productGlimpse.heading}
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr]">
          {/* Scene */}
          <figure className="relative overflow-hidden rounded-[4px]">
            <Image
              src={productGlimpse.scene.image}
              alt={productGlimpse.scene.alt}
              width={1600}
              height={1000}
              priority={false}
              className="h-full w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 p-4">
              <p className="font-display text-ink mx-auto max-w-[80%] rounded-[3px] bg-cream/90 p-3 text-[13px] italic leading-[1.45]">
                {productGlimpse.scene.caption}
              </p>
            </figcaption>
          </figure>

          {/* Dialogue */}
          <div className="flex flex-col rounded-[4px] border border-rule bg-parchment-2 p-5">
            <div className="flex flex-col gap-3 font-display text-[13px] leading-[1.55] text-body">
              {productGlimpse.dialogue.map((turn, i) => (
                <div key={i}>
                  <strong
                    className={
                      turn.isAi ? "text-terracotta" : "text-ink"
                    }
                  >
                    {turn.speaker}:
                  </strong>{" "}
                  <span className={turn.isAi ? "italic" : ""}>{turn.text}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 font-body text-whisper text-[10px] uppercase tracking-[0.1em]">
              — {productGlimpse.dialogueCaption}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
