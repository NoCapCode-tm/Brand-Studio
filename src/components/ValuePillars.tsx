import { VALUE_PILLARS } from '../data/catalog';

export function ValuePillars() {
  return (
    <section
      aria-label="Brand Studio Craft Standards"
      className="border-y border-[#E5E5E3] bg-white"
    >
      <div
        data-gsap="stagger-grid"
        className="bs-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E5E3]"
      >
        {VALUE_PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            data-gsap-item
            className="py-7 sm:py-8 lg:py-10 px-2 sm:px-6 lg:px-8 first:pl-2 lg:first:pl-0 last:pr-2 lg:last:pr-0 flex items-start gap-4"
          >
            <span className="text-[11px] tracking-[0.18em] text-[#9A968E] font-medium pt-0.5 tabular-nums">
              {pillar.number}
            </span>
            <div>
              <h3 className="text-[13px] sm:text-[14px] font-medium text-[#0A0A0A] tracking-[-0.01em]">
                {pillar.title}
              </h3>
              <p className="text-[11.5px] text-[#6E6B66] mt-0.5">{pillar.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
