import Image from "next/image";
import {
  MapPin,
  Clock,
  Phone,
  Navigation as NavIcon,
  ExternalLink,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { faqItems } from "@/data/faq";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export const metadata = {
  title: "Visit Us | Showroom Address, Timings & Google Maps Directions",
  description:
    "Visit RM Sathasivan Pillai at Main Road, near Kuzhithurai Bus Stop, Kanyakumari District. Open every day from 9 AM to 9 PM. Call or WhatsApp +91 89038 73679.",
};

export default function VisitUsPage() {
  return (
    <div className="bg-[#FAF5EC]">
      {/* Header + Showroom Image */}
      <section className="bg-white border-b border-[#E8DFD5]">
        <div className="site-container pt-6 pb-16">
          <div className="mb-8">
            <Breadcrumb items={[{ label: "Visit Us" }]} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                Showroom Location
              </span>
              <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#101B50] leading-[1.1]">
                Visit RM Sathasivan Pillai, Kuzhithurai.
              </h1>
              <p className="text-[15px] sm:text-[17px] text-[#777584] leading-relaxed">
                Step into our Main Road showroom right near Kuzhithurai Bus
                Stop for women&apos;s sarees and kurtis, men&apos;s formals and
                veshtis, kids&apos; clothing, and complete wedding collections.
              </p>

              {/* Contact Details Card */}
              <div className="rounded-3xl border border-[#E8DFD5] bg-[#FAF5EC] p-6 space-y-4">
                <div className="group flex items-start gap-3.5 rounded-2xl p-2 -m-2 hover:bg-white hover:shadow-xs transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl bg-[#101B50] text-[#C7A56B] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#777584]">
                      Showroom Address
                    </h2>
                    <p className="text-sm sm:text-base font-semibold text-[#101B50] mt-0.5">
                      RM Sathasivan Pillai
                    </p>
                    <p className="text-sm text-[#777584]">
                      {siteConfig.contact.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-3.5 rounded-2xl p-2 -m-2 hover:bg-white hover:shadow-xs transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl bg-[#F1E9DC] border border-[#E8DFD5] text-[#85283F] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#777584]">
                      Opening Hours
                    </h2>
                    <p className="text-sm sm:text-base font-semibold text-[#101B50] mt-0.5">
                      {siteConfig.contact.hours}
                    </p>
                    <p className="text-xs text-[#777584]">
                      Open all 7 days of the week including Sundays
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-3.5 rounded-2xl p-2 -m-2 hover:bg-white hover:shadow-xs transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl bg-[#F1E9DC] border border-[#E8DFD5] text-[#85283F] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[#777584]">
                      Phone &amp; WhatsApp Desk
                    </h2>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-base font-bold text-[#85283F] hover:text-[#101B50] hover:underline block mt-0.5 transition-colors"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-7 py-3.5 text-sm font-bold text-white border border-[#C7A56B]/30 shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <NavIcon className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                <a
                  href={getWhatsAppUrl(
                    "Hello RM Sathasivan Pillai, I am planning to visit your Kuzhithurai showroom and would like some assistance."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:shadow-[0_12px_26px_-6px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 hover:brightness-105 transition-all duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Large Showroom Photograph */}
            <ScrollReveal delay={0.1} className="lg:col-span-6 space-y-2">
              <div className="group relative aspect-[16/11] rounded-3xl overflow-hidden border-2 border-[#C7A56B]/45 bg-[#F1E9DC] shadow-lg">
                <Image
                  src="/images/showroom/showroom-interior.jpg"
                  alt="RM Sathasivan Pillai Showroom Interior"
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <p className="text-[11px] text-[#777584]">
                * Representative showroom interior display.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="site-container section-pad">
        <ScrollReveal>
          <div className="rounded-3xl border border-[#E8DFD5] bg-white overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8 border-b border-[#E8DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#101B50]">
                  Find Us Near Kuzhithurai Bus Stop
                </h2>
                <p className="text-sm text-[#777584] mt-1">
                  {siteConfig.contact.fullAddress}
                </p>
              </div>
              <a
                href={siteConfig.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#101B50]/25 bg-[#FAF5EC] px-5 py-2.5 text-sm font-bold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:-translate-y-0.5 transition-all duration-200 shrink-0"
              >
                <NavIcon className="w-4 h-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-0.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            <div className="relative w-full h-[360px] sm:h-[440px] bg-[#F1E9DC]">
              <iframe
                title="RM Sathasivan Pillai Kuzhithurai Location Map"
                src={siteConfig.contact.googleMapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Frequently Asked Questions */}
      <section className="site-container pb-20">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal className="text-center space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#85283F]">
              Quick Answers
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101B50]">
              Frequently Asked Questions
            </h2>
          </ScrollReveal>

          <FaqAccordion items={faqItems} />
        </div>
      </section>
    </div>
  );
}
