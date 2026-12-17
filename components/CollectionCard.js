import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CollectionCard({ collection }) {
  const tags = collection.cardTags || collection.subcategories.slice(0, 4);

  return (
    <Link
      href={collection.slug}
      className="group relative flex flex-col justify-end overflow-hidden rounded-3xl min-h-[430px] sm:min-h-[480px] border border-[#E8DFD5] shadow-[0_12px_32px_-12px_rgba(16,27,80,0.2)] hover:border-[#C7A56B] hover:shadow-[0_24px_48px_-14px_rgba(16,27,80,0.32)] hover:-translate-y-1.5 transition-all duration-300 ease-out"
    >
      <Image
        src={collection.image}
        alt={`${collection.name} clothing collection at RM Sathasivan Pillai`}
        fill
        className="object-cover object-top group-hover:scale-106 transition-transform duration-700 ease-out"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
      />

      {/* Deep Blue & Burgundy refined dark overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#101B50]/95 via-[#101B50]/45 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Large top-left collection number in Soft Gold / Cream */}
      <span
        aria-hidden="true"
        className="absolute top-5 left-6 font-serif-display text-5xl font-bold text-[#FAF5EC]/40 group-hover:text-[#C7A56B] group-hover:translate-x-1 transition-all duration-300"
      >
        {collection.number}
      </span>

      {/* Card content */}
      <div className="relative z-10 p-6 sm:p-7 space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7A56B] mb-1">
            {collection.tagline}
          </p>
          <h3 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#FAF5EC]">
            {collection.name}
          </h3>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#FAF5EC]/15 backdrop-blur-xs text-[#FAF5EC] border border-[#C7A56B]/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] text-[#101B50] px-5 py-2.5 text-xs sm:text-sm font-bold shadow-md group-hover:bg-[#C7A56B] group-hover:text-[#101B50] transition-colors duration-200">
            <span>Shop the Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
          </span>
        </div>
      </div>
    </Link>
  );
}
