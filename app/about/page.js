import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  HeartHandshake,
  Sparkles,
  MapPin,
  Clock,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import AboutTimeline from "@/components/AboutTimeline";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
  CountUpNumber,
} from "@/components/MotionPrimitives";
import { collections } from "@/data/categories";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: "About Us | Kuzhithurai's Family Clothing House",
  description:
    "Learn about RM Sathasivan Pillai, Kuzhithurai's trusted family clothing showroom offering silk sarees, men's shirts & veshtis, kidswear, and wedding attire under one roof.",
};

const values = [
  {
    icon: Users,
    title: "Built Around Every Generation",
    description:
      "Shopping for a festival or wedding should be joyful and effortless. Our showroom brings grandparents, parents, youth, and children together under one welcoming roof.",
  },
  {
    icon: Sparkles,
    title: "Curated Fabrics & Craftsmanship",
    description:
      "From rich Kanchipuram zari borders to breathable South Indian cottons and tailored poplin formals, every rack is curated for comfort and lasting beauty.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Personal Guidance",
    description:
      "Our showroom team helps families match shades, choose appropriate sizes, and coordinate bridal, groom, and celebration wardrobes with patience and care.",
  },
];

const aboutStats = [
  { target: 4, suffix: "", label: "Dedicated Clothing Collections" },
  { target: 1000, suffix: "s", label: "Styles Across All Ages" },
  { target: 7, suffix: " Days", label: "Open Every Week (9 AM – 9 PM)" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAF5EC]">
      {/* Hero Editorial Intro */}
      <section className="bg-white border-b border-[#E8DFD5]">
        <div className="site-container pt-6 pb-16">
          <div className="mb-8">
            <Breadcrumb items={[{ label: "About Us" }]} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                Our Story · Kuzhithurai
              </span>
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#101B50] leading-[1.08]">
                Dressing families across Kuzhithurai &amp;{" "}
                <span className="italic text-[#85283F]">Kanyakumari.</span>
              </h1>
              <p className="font-tamil text-lg font-semibold text-[#85283F]">
                குடும்பம் முழுவதற்கும் ஆடைகள்
              </p>
              <p className="text-[15px] sm:text-[17px] text-[#777584] leading-relaxed">
                At RM Sathasivan Pillai, clothing is more than fabric—it is part
                of every family milestone, temple morning, school year, and
                wedding celebration. Situated on Main Road near Kuzhithurai Bus
                Stop, our showroom is designed so the entire family can shop
                together comfortably under one roof.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-6">
              <div className="group relative aspect-[16/10] rounded-3xl overflow-hidden border-2 border-[#C7A56B]/45 bg-[#F1E9DC] shadow-lg">
                <Image
                  src="/images/showroom/showroom-interior.jpg"
                  alt="RM Sathasivan Pillai Showroom Experience"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-[#777584] mt-2">
                * Representative showroom &amp; textile imagery.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Showroom Count-Up Highlights */}
      <section className="border-b border-[#E8DFD5] bg-[#FAF5EC]">
        <div className="site-container py-10 sm:py-12">
          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#E8DFD5]"
          >
            {aboutStats.map((stat, idx) => (
              <StaggerItem
                key={stat.label}
                className="flex flex-col items-center text-center pt-5 first:pt-0 sm:pt-0 px-4"
              >
                <span
                  className={`font-serif-display text-4xl sm:text-5xl font-bold leading-none mb-2 ${
                    idx === 1 ? "text-[#85283F]" : "text-[#101B50]"
                  }`}
                >
                  <CountUpNumber target={stat.target} suffix={stat.suffix} />
                </span>
                <span className="text-sm font-medium text-[#777584]">
                  {stat.label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Brand Story & Scroll-Driven Timeline */}
      <section className="site-container section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <ScrollReveal className="lg:col-span-5">
            <div className="group relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#C7A56B]/45 bg-[#F1E9DC] shadow-md">
              <Image
                src="/images/hero/hero-women.jpg"
                alt="Traditional Kanchipuram silk saree collection"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                Our Journey &amp; Concept
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#101B50] mt-2 leading-[1.12]">
                One trusted address for everyday wear and life&apos;s grandest
                occasions.
              </h2>

              <div className="space-y-4 text-[15px] sm:text-base text-[#777584] leading-relaxed mt-4">
                <p>
                  Families across Kanyakumari District visit Kuzhithurai looking
                  for dependable quality, honest guidance, and wide variety
                  without having to travel from store to store. RM Sathasivan
                  Pillai brings together four dedicated clothing worlds—Women,
                  Men, Kids, and Wedding—so every member of the household finds
                  their fit.
                </p>
                <p>
                  Whether you are choosing a Kanchipuram silk saree for a
                  muhurtham, a crisp kasavu veshti and shirt for a family
                  function, bright festive frocks for children, or durable
                  school and office essentials, our shelves are updated weekly
                  with fresh arrivals.
                </p>
                <div className="rounded-2xl border border-dashed border-[#C7A56B] bg-white p-4 text-xs text-[#777584]">
                  <strong className="text-[#101B50]">
                    Heritage Milestone Note:
                  </strong>{" "}
                  Business founding year, family leadership milestones, and
                  store expansion notes can be added here upon confirmation with
                  the showroom owners.
                </div>
              </div>
            </ScrollReveal>

            <div className="pt-4">
              <AboutTimeline />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-white border-y border-[#E8DFD5] section-pad">
        <div className="site-container">
          <ScrollReveal className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
              What Guides Us
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50]">
              Our Showroom Values
            </h2>
          </ScrollReveal>

          <StaggerGrid
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={val.title}>
                  <div className="group h-full rounded-3xl border border-[#E8DFD5] bg-[#FAF5EC] p-7 space-y-4 hover:border-[#C7A56B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-[#101B50] text-[#C7A56B] flex items-center justify-center shadow-sm group-hover:bg-[#85283F] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#101B50]">
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#777584] leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Four Collections Overview */}
      <section className="site-container section-pad">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
                Under One Roof
              </span>
              <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#101B50] mt-1">
                Explore Our Four Collections
              </h2>
            </div>
            <Link
              href="/new-in"
              className="group text-sm font-bold text-[#85283F] hover:text-[#101B50] inline-flex items-center gap-1 transition-colors"
            >
              <span>See New Arrivals</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <StaggerGrid
          stagger={0.07}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {collections.map((col) => (
            <StaggerItem key={col.id}>
              <Link
                href={col.slug}
                className="group block h-full rounded-2xl border border-[#E8DFD5] bg-white overflow-hidden hover:border-[#C7A56B] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9DC]">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-xs font-bold text-[#C7A56B]">
                    {col.number}
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-[#101B50] group-hover:text-[#85283F] transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-[#777584] line-clamp-2">
                    {col.description}
                  </p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Visit Us CTA */}
      <section className="site-container pb-20">
        <ScrollReveal>
          <div className="rounded-3xl luxury-gradient animate-gradient-shift p-8 sm:p-12 text-[#FAF5EC] border border-[#C7A56B]/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white">
                Visit RM Sathasivan Pillai in Kuzhithurai
              </h2>
              <div className="flex flex-wrap gap-5 text-sm text-[#FAF5EC]/90">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C7A56B]" />
                  {siteConfig.contact.addressLine}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C7A56B]" />
                  {siteConfig.contact.hours}
                </span>
              </div>
            </div>

            <Link
              href="/visit-us"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF5EC] text-[#101B50] px-7 py-3.5 text-sm font-bold shadow-lg hover:bg-[#C7A56B] hover:-translate-y-0.5 transition-all duration-200 shrink-0"
            >
              <span>Get Directions &amp; Store Details</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
