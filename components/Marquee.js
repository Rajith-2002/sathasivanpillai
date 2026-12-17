import { siteConfig } from "@/data/siteConfig";

export default function Marquee() {
  const items = siteConfig.marqueeItems;

  const renderTrack = (prefix) =>
    items.map((item, idx) => (
      <span
        key={`${prefix}-${idx}`}
        className="inline-flex items-center gap-6 px-3 text-[#FAF5EC]"
      >
        <span className="font-serif-display italic text-xl sm:text-2xl tracking-wide font-medium">
          {item}
        </span>
        <span className="text-[#C7A56B] text-sm select-none" aria-hidden="true">
          ✦
        </span>
      </span>
    ));

  return (
    <section
      aria-label="Featured Clothing Categories"
      className="w-full bg-[#101B50] py-4 overflow-hidden select-none border-y border-[#C7A56B]/30"
    >
      <div className="animate-marquee">
        <div className="flex items-center">{renderTrack("a")}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack("b")}
        </div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack("c")}
        </div>
      </div>
    </section>
  );
}
