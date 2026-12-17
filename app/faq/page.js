import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import FaqAccordion from "@/components/FaqAccordion";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { faqItems } from "@/data/faq";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";

export const metadata = {
  title: "Help & FAQ | RM Sathasivan Pillai, Kuzhithurai",
  description:
    "Answers to common questions about RM Sathasivan Pillai showroom location, opening hours, wedding collections, kidswear, and WhatsApp availability checks.",
};

export default function FaqPage() {
  return (
    <div className="bg-[#FAF5EC] min-h-[75vh]">
      <div className="site-container pt-6 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <Breadcrumb items={[{ label: "Help & FAQ" }]} />
          </div>

          <ScrollReveal className="space-y-3 mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-4 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
              Showroom Support
            </span>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-[#101B50]">
              Frequently Asked Questions
            </h1>
            <p className="text-[15px] sm:text-[17px] text-[#777584]">
              Everything you need to know before visiting RM Sathasivan Pillai
              on Main Road, near Kuzhithurai Bus Stop.
            </p>
          </ScrollReveal>

          <FaqAccordion items={faqItems} />

          {/* Still Have Questions CTA */}
          <ScrollReveal className="mt-12">
            <div className="rounded-3xl luxury-gradient animate-gradient-shift p-8 sm:p-10 text-[#FAF5EC] border border-[#C7A56B]/40 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2">
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-white">
                  Still have a question?
                </h2>
                <p className="text-sm text-[#FAF5EC]/85">
                  Reach our Kuzhithurai showroom desk daily from 9 AM to 9 PM.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={getWhatsAppUrl(
                    "Hello RM Sathasivan Pillai, I have a question regarding your showroom."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white hover:brightness-105 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] text-[#101B50] px-5 py-3 text-sm font-bold hover:bg-[#C7A56B] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Showroom</span>
                </a>
                <Link
                  href="/visit-us"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#C7A56B]/50 bg-white/10 px-5 py-3 text-sm font-bold text-[#FAF5EC] hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Visit Us</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
