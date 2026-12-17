import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  Sparkles,
  Award,
  HeartHandshake,
  MapPin,
  Clock,
  Instagram,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import CollectionCard from "@/components/CollectionCard";
import NewArrivalsCarousel from "@/components/NewArrivalsCarousel";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
  CountUpNumber,
} from "@/components/MotionPrimitives";
import {
  collections,
  categoryQuickLinks,
  occasions,
  familyLooks,
} from "@/data/categories";
import { products } from "@/data/products";
import { siteConfig } from "@/data/siteConfig";

const stats = [
  { target: 4, suffix: "", label: "Collections, one roof" },
  { target: 1000, suffix: "s", label: "Styles in store" },
  { target: 7, suffix: " days", label: "Open every week" },
];

const whyChooseUs = [
  {
    icon: Users,
    title: "Collections for the Entire Family",
    description:
      "Women's silk and cotton sarees, men's shirts and veshtis, bright kidswear, and wedding attire brought together seamlessly under one roof.",
  },
  {
    icon: Sparkles,
    title: "Traditional and Modern Styles",
    description:
      "Handpicked Kanchipuram weaves and temple-border kasavu alongside contemporary kurtis, tailored formals, and festive frocks.",
  },
  {
    icon: Award,
    title: "Quality Clothing",
    description:
      "Carefully inspected fabrics—pure silk blends, combed cotton poplin, and soft breathable weaves built for lasting comfort.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Showroom Experience",
    description:
      "Personal assistance for weddings, family functions, and everyday shopping right near Kuzhithurai Bus Stop.",
  },
];

const galleryImages = [
  {
    src: "/images/showroom/showroom-sarees.jpg",
    alt: "Stacked Kanchipuram silk sarees in jewel tones",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/hero/hero-women.jpg",
    alt: "Royal blue Kanchipuram silk saree",
    span: "",
  },
  {
    src: "/images/products/wedding-groom-set.jpg",
    alt: "South Indian groom silk shirt and kasavu veshti",
    span: "",
  },
  {
    src: "/images/products/kids-pattu-pavadai.jpg",
    alt: "Kids traditional pattu pavadai",
    span: "",
  },
  {
    src: "/images/products/mens-formal-shirt-sky.jpg",
    alt: "Tailored sky blue men's formal shirt",
    span: "",
  },
  {
    src: "/images/showroom/showroom-mens.jpg",
    alt: "Tailored formal and casual shirts rack",
    span: "md:col-span-2",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* SECTION 1: HERO BANNER */}
      <HeroSection />

      {/* SECTION 2: SHOWROOM STATISTICS (White alternate section, Burgundy/Deep Blue serif numbers) */}
      <section
        aria-label="Showroom Statistics"
        className="border-y border-[#E8DFD5] bg-white"
      >
        <div className="site-container py-10 sm:py-14">
          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 sm:grid-cols-3 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#E8DFD5]"
          >
            {stats.map((stat, idx) => (
              <StaggerItem
                key={stat.label}
                className="flex flex-col items-center text-center pt-6 first:pt-0 sm:pt-0 px-4"
              >
                <span
                  className={`font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-none mb-2 ${
                    idx === 1 ? "text-[#85283F]" : "text-[#101B50]"
                  }`}
                >
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </span>
                <span className="text-sm sm:text-base font-medium text-[#777584]">
                  {stat.label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 3: CATEGORY QUICK LINKS (Cream section, thin Soft Gold borders) */}
      <section
        aria-label="Quick Category Shortcuts"
        className="py-12 sm:py-16 bg-[#FAF5EC]"
      >
        <div className="site-container">
          <StaggerGrid
            stagger={0.045}
            className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-6"
          >
            {categoryQuickLinks.map((cat) => (
              <StaggerItem key={cat.label}>
                <Link
                  href={cat.href}
                  className="group flex flex-col items-center text-center gap-2.5 hover:-translate-y-1.5 transition-transform duration-300 ease-out"
                >
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full p-[2.5px] bg-[#C7A56B]/75 group-hover:bg-[#85283F] group-hover:shadow-[0_10px_24px_-6px_rgba(133,40,63,0.32)] transition-all duration-300 shadow-xs">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#F1E9DC] border-2 border-[#FAF5EC]">
                      <Image
                        src={cat.image}
                        alt={cat.label}
                        fill
                        className="object-cover object-top group-hover:scale-110 transition-transform duration-500 ease-out"
                        sizes="80px"
                      />
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#101B50] group-hover:text-[#85283F] transition-colors duration-200">
                    {cat.label}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 4: MARQUEE (Deep Blue + Cream + Gold) */}
      <Marquee />

      {/* SECTION 5: OUR COLLECTIONS (Cream section) */}
      <section id="collections" className="section-pad bg-[#FAF5EC]">
        <div className="site-container">
          <ScrollReveal className="max-w-2xl space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
              Our Collections
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#101B50] leading-[1.12]">
              Everything the family needs, under one roof.
            </h2>
            <p className="text-[15px] sm:text-[17px] text-[#777584] leading-relaxed">
              Our store carries the full range for women, men and kids, plus a
              wedding collection for the big day.
            </p>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {collections.map((collection) => (
              <StaggerItem key={collection.id}>
                <CollectionCard collection={collection} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 6: NEW ARRIVALS (White alternate section) */}
      <NewArrivalsCarousel products={products} />

      {/* SECTION 7: SHOP BY OCCASION (Cream section) */}
      <section className="section-pad bg-[#FAF5EC]">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                  Dressed For Every Moment
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] leading-tight">
                  Shop by Occasion
                </h2>
              </div>
              <Link
                href="/wedding"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#85283F] hover:text-[#101B50] transition-colors duration-200"
              >
                <span>Browse Festive &amp; Bridal</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {occasions.map((occ) => (
              <StaggerItem key={occ.id}>
                <Link
                  href={occ.href}
                  className="group relative block overflow-hidden rounded-2xl aspect-[4/3] border border-[#E8DFD5] hover:border-[#C7A56B] shadow-sm hover:shadow-[0_18px_36px_-12px_rgba(16,27,80,0.22)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Image
                    src={occ.image}
                    alt={occ.title}
                    fill
                    className="object-cover object-top group-hover:scale-106 transition-transform duration-700 ease-out"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101B50]/92 via-[#101B50]/30 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif-display text-2xl sm:text-[26px] font-bold text-[#FAF5EC]">
                        {occ.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#FAF5EC]/85 line-clamp-1 mt-0.5">
                        {occ.subtitle}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-[#FAF5EC]/15 backdrop-blur-xs border border-[#C7A56B]/50 flex items-center justify-center text-[#FAF5EC] group-hover:bg-[#C7A56B] group-hover:text-[#101B50] group-hover:scale-105 transition-all duration-200 shrink-0">
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 8: FEATURED COLLECTION BANNER (Deep Blue + Burgundy Luxury Gradient) */}
      <section className="py-6 sm:py-10 bg-[#FAF5EC]">
        <div className="site-container">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl luxury-gradient animate-gradient-shift text-[#FAF5EC] border border-[#C7A56B]/40 shadow-[0_24px_48px_-16px_rgba(16,27,80,0.42)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 space-y-5 relative z-10">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC]/12 backdrop-blur-xs border border-[#C7A56B]/40 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#C7A56B]">
                    Featured Wedding Edit
                  </span>
                  <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[48px] font-bold leading-[1.12] text-white">
                    Every celebration deserves{" "}
                    <span className="italic text-[#C7A56B]">something special.</span>
                  </h2>
                  <p className="text-[15px] sm:text-base text-[#FAF5EC]/85 leading-relaxed max-w-xl">
                    Explore bridal Kanchipuram silk sarees, groom kasavu veshti
                    and silk shirt sets, reception wear, and matched family
                    collections prepared for muhurtham mornings.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/wedding"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] text-[#101B50] px-7 py-3.5 text-sm sm:text-base font-bold shadow-lg hover:bg-[#C7A56B] hover:text-[#101B50] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <span>Explore Wedding Collection</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] w-full overflow-hidden">
                  <Image
                    src="/images/wedding/wedding-collection.jpg"
                    alt="South Indian bridal celebration in traditional silk attire"
                    fill
                    className="object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#85283F]/65 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 9: SHOP THE LOOK (Cream section) */}
      <section className="section-pad bg-[#FAF5EC]">
        <div className="site-container">
          <ScrollReveal className="max-w-2xl space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
              Coordinated Dressing
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] leading-tight">
              Shop the Family Look
            </h2>
            <p className="text-[15px] sm:text-base text-[#777584]">
              Pair sarees, veshtis, shirts, and kidswear in harmonious colours
              for weddings, festivals, and family portraits.
            </p>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {familyLooks.map((look) => (
              <StaggerItem key={look.id}>
                <Link
                  href={look.href}
                  className="group flex flex-col h-full rounded-3xl bg-white border border-[#E8DFD5] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C7A56B] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9DC]">
                    <Image
                      src={look.image}
                      alt={look.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {look.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F1E9DC] text-[#85283F]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-serif-display text-2xl font-bold text-[#101B50] group-hover:text-[#85283F] transition-colors duration-200">
                      {look.title}
                    </h3>
                    <p className="text-sm text-[#777584] leading-relaxed flex-1">
                      {look.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#85283F] pt-1">
                      <span>Explore Look</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 10: WHY CHOOSE US (White alternate section) */}
      <section className="section-pad bg-white border-y border-[#E8DFD5]">
        <div className="site-container">
          <ScrollReveal className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
              The RM Sathasivan Pillai Promise
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] leading-tight">
              Why Families Choose Our Showroom
            </h2>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="group h-full rounded-2xl border border-[#E8DFD5] bg-[#FAF5EC] p-6 sm:p-7 space-y-4 hover:border-[#C7A56B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-[#101B50] text-[#C7A56B] flex items-center justify-center shadow-sm group-hover:bg-[#85283F] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif-display text-xl font-bold text-[#101B50] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#777584] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 11: SHOWROOM INTRODUCTION (Cream section) */}
      <section className="section-pad bg-[#FAF5EC]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8 relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#E8DFD5] shadow-md group bg-[#F1E9DC]">
                <Image
                  src="/images/showroom/showroom-interior.jpg"
                  alt="Spacious family clothing showroom interior display"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              <div className="sm:col-span-4 relative aspect-[4/3] sm:aspect-auto rounded-3xl overflow-hidden border border-[#E8DFD5] shadow-md group bg-[#F1E9DC]">
                <Image
                  src="/images/showroom/showroom-sarees.jpg"
                  alt="Folded Kanchipuram silk sarees on showroom shelves"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                />
              </div>
              <p className="sm:col-span-12 text-[11px] text-[#777584]">
                * Representative editorial showroom &amp; textile display
                imagery; visit our Kuzhithurai showroom to explore live stock.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                Visit Our Kuzhithurai Showroom
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#101B50] leading-[1.12]">
                A welcoming space for every family milestone.
              </h2>
              <p className="text-[15px] sm:text-base text-[#777584] leading-relaxed">
                Located right on Main Road near Kuzhithurai Bus Stop, RM
                Sathasivan Pillai brings dedicated floors and sections for silk
                sarees, daily wear, men&apos;s formals and veshtis, children&apos;s
                outfits, and bridal trousseau shopping.
              </p>

              <div className="space-y-3 rounded-2xl border border-[#E8DFD5] bg-white p-5 hover:border-[#C7A56B] transition-colors duration-200">
                <p className="flex items-start gap-3 text-sm text-[#171B32] font-medium">
                  <MapPin className="w-4 h-4 text-[#85283F] shrink-0 mt-0.5" />
                  <span>{siteConfig.contact.fullAddress}</span>
                </p>
                <p className="flex items-center gap-3 text-sm text-[#171B32] font-medium">
                  <Clock className="w-4 h-4 text-[#85283F] shrink-0" />
                  <span>{siteConfig.contact.hours}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/visit-us"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-7 py-3.5 text-sm font-semibold text-white border border-[#C7A56B]/30 shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Visit Us</span>
                  <ArrowRight className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#85283F] hover:bg-[#6E1F33] px-6 py-3.5 text-sm font-semibold text-[#FAF5EC] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Our Story</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 12: INSTAGRAM / SOCIAL GALLERY (White alternate section) */}
      <section className="section-pad bg-white border-t border-[#E8DFD5]">
        <div className="site-container">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                  Showroom Lookbook
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] leading-tight">
                  Style Moments &amp; Showroom Highlights
                </h2>
              </div>

              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-[#FAF5EC] px-5 py-2.5 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:-translate-y-0.5 transition-all duration-200"
              >
                <Instagram className="w-4 h-4 text-[#85283F] transition-transform duration-200 group-hover:scale-110" />
                <span>Follow Our Collections</span>
              </a>
            </div>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.06}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[170px] sm:auto-rows-[210px]"
          >
            {galleryImages.map((img, i) => (
              <StaggerItem key={i} className={img.span}>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${img.alt} on Instagram`}
                  className="group relative block w-full h-full overflow-hidden rounded-2xl border border-[#E8DFD5] bg-[#F1E9DC]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover object-top group-hover:scale-107 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#101B50]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  >
                    <span className="w-11 h-11 rounded-full bg-[#FAF5EC] border border-[#C7A56B] text-[#85283F] flex items-center justify-center shadow-lg transform scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                      <Instagram className="w-5 h-5" />
                    </span>
                  </div>
                </a>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
