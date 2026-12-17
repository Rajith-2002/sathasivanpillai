import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGrid from "@/components/ProductGrid";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { collections } from "@/data/categories";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export default function CollectionView({
  title,
  eyebrow,
  description,
  heroImage,
  products,
  subcategories,
  initialSubcategory = "All",
  currentCollectionId,
  promoTitle = "Looking for a specific colour or family set?",
  promoText = "Message our Kuzhithurai showroom team on WhatsApp to check live availability across sizes and shades before you visit.",
}) {
  const relatedCollections = collections.filter(
    (c) => c.id !== currentCollectionId
  );

  return (
    <div className="bg-[#FAF5EC]">
      {/* Top Breadcrumb + Hero Banner */}
      <section className="relative border-b border-[#E8DFD5] bg-white overflow-hidden">
        <div className="site-container pt-6 pb-12 sm:pb-16">
          <div className="mb-6">
            <Breadcrumb items={[{ label: title }]} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <ScrollReveal y={12} duration={0.45}>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                  {eyebrow}
                </span>
              </ScrollReveal>
              <ScrollReveal y={16} delay={0.05} duration={0.55}>
                <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-bold text-[#101B50] leading-[1.1]">
                  {title}
                </h1>
              </ScrollReveal>
              <ScrollReveal y={14} delay={0.12} duration={0.55}>
                <p className="text-[15px] sm:text-[17px] text-[#777584] leading-relaxed max-w-2xl">
                  {description}
                </p>
              </ScrollReveal>
              <ScrollReveal y={12} delay={0.18} duration={0.5}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center rounded-full border border-[#E8DFD5] bg-[#FAF5EC] px-4 py-1.5 text-xs font-semibold text-[#101B50]">
                    {products.length} Curated Styles Shown
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#E8DFD5] bg-[#FAF5EC] px-4 py-1.5 text-xs font-semibold text-[#777584]">
                    More designs available in-store at Kuzhithurai
                  </span>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.1} y={14} className="lg:col-span-5">
              <div className="group relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[5/4] rounded-3xl overflow-hidden border-2 border-[#C7A56B]/45 bg-[#F1E9DC] shadow-lg">
                <Image
                  src={heroImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover object-top group-hover:scale-104 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101B50]/45 via-transparent to-transparent"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Filter + Sort + Product Grid */}
      <section className="site-container section-pad">
        <ProductGrid
          key={`${currentCollectionId}-${initialSubcategory}`}
          products={products}
          subcategories={subcategories}
          initialSubcategory={initialSubcategory}
        />
      </section>

      {/* Promotional Showroom / WhatsApp Banner */}
      <section className="site-container pb-16">
        <ScrollReveal>
          <div className="rounded-3xl luxury-gradient animate-gradient-shift p-8 sm:p-12 text-[#FAF5EC] border border-[#C7A56B]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                {promoTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#FAF5EC]/85 leading-relaxed">
                {promoText}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={getWhatsAppUrl(
                  `Hello RM Sathasivan Pillai, I am browsing your ${title} collection and would like to check available options in your showroom.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md hover:shadow-[0_10px_24px_-4px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                <span>Ask on WhatsApp</span>
              </a>

              <Link
                href="/visit-us"
                className="group inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] px-6 py-3 text-sm font-bold text-[#101B50] hover:bg-[#C7A56B] transition-colors duration-200 hover:-translate-y-0.5"
              >
                <span>Visit Showroom</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Related Collections */}
      <section className="bg-white border-t border-[#E8DFD5] section-pad">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                  Keep Exploring
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#101B50] mt-1">
                  Related Collections
                </h2>
              </div>
              <Link
                href="/new-in"
                className="group text-sm font-bold text-[#85283F] hover:text-[#101B50] inline-flex items-center gap-1 transition-colors"
              >
                <span>New Arrivals</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {relatedCollections.map((col) => (
              <StaggerItem key={col.id}>
                <Link
                  href={col.slug}
                  className="group relative flex items-end overflow-hidden rounded-2xl min-h-[260px] border border-[#E8DFD5] hover:border-[#C7A56B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101B50]/92 via-[#101B50]/35 to-transparent"
                  />
                  <div className="relative z-10 p-6 w-full flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#C7A56B]">
                        {col.number}
                      </p>
                      <h3 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#FAF5EC]">
                        {col.name}
                      </h3>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#FAF5EC]/15 backdrop-blur-xs border border-[#C7A56B]/50 flex items-center justify-center text-[#FAF5EC] group-hover:bg-[#C7A56B] group-hover:text-[#101B50] transition-colors duration-200">
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
