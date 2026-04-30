import { founders } from "@/content/landing";

export function Founders() {
  return (
    <section className="bg-parchment-2">
      <div className="mx-auto max-w-[1100px] px-6 py-20 md:py-28">
        <div className="font-body text-whisper text-[11px] font-semibold uppercase tracking-[0.2em]">
          {founders.sectionLabel}
        </div>
        <h2 className="font-display text-ink mt-3 max-w-[640px] text-2xl font-semibold italic leading-[1.3] md:text-[28px]">
          {founders.heading}
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {founders.list.map((person, i) => (
            <div key={person.name}>
              <div
                className="h-16 w-16 rounded-full"
                style={{ background: i === 0 ? "#A0522D" : "#5C3317" }}
                aria-hidden
              />
              <div className="font-display text-ink mt-3 text-[16px] font-semibold">
                {person.name}
              </div>
              <div className="font-body text-terracotta mt-1 text-[11px] font-semibold uppercase tracking-[0.08em]">
                {person.role}
              </div>
              <p className="font-body text-body mt-3 text-[13.5px] leading-[1.6]">
                {person.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
