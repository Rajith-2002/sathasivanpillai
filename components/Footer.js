"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/data/siteConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { ScrollReveal } from "@/components/MotionPrimitives";

const collectionLinks = [
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Kids", href: "/kids" },
  { label: "Wedding", href: "/wedding" },
  { label: "New In", href: "/new-in" },
];

const popularLinks = [
  { label: "Silk Sarees", href: "/women?sub=Silk+Sarees" },
  { label: "Veshtis", href: "/men?sub=Veshtis" },
  { label: "Shirts", href: "/men?sub=Formal+Shirts" },
  { label: "Frocks", href: "/kids?sub=Girls%27+Frocks" },
  { label: "School Wear", href: "/kids?sub=School+Wear" },
];

const companyLinks = [
  { label: "Our Story", href: "/about" },
  { label: "Visit Us", href: "/visit-us" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Help & FAQ", href: "/faq" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#101B50] text-[#FAF5EC] overflow-hidden">
      {/* Top Soft Gold decorative separator */}
      <div className="h-1 w-full bg-gradient-to-r from-[#85283F] via-[#C7A56B] to-[#85283F]" />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-96 h-96 rounded-full bg-[#173CC5]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-[#85283F]/20 blur-3xl"
      />

      <div className="relative site-container pt-16 pb-10">
        <ScrollReveal y={20}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C7A56B]/20">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center gap-4 group">
                <div className="rounded-2xl bg-[#FAF5EC] px-3.5 py-2 shadow-md border border-[#C7A56B]/40 shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Image
                    src={siteConfig.logo.src}
                    alt={siteConfig.logo.alt}
                    width={siteConfig.logo.width}
                    height={siteConfig.logo.height}
                    className="h-14 sm:h-16 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="font-serif-display text-xl font-bold tracking-tight text-white group-hover:text-[#C7A56B] transition-colors duration-200">
                    RM Sathasivan Pillai
                  </p>
                  <p className="text-[11px] text-[#C7A56B] font-semibold tracking-[0.14em] uppercase">
                    Kuzhithurai&apos;s Family Clothing House
                  </p>
                </div>
              </Link>

              <p className="text-sm text-[#FAF5EC]/80 leading-relaxed max-w-sm">
                A trusted destination for women&apos;s silk sarees &amp; kurtis,
                men&apos;s shirts &amp; veshtis, bright kidswear, and complete
                wedding attire—all under one roof in Kuzhithurai.
              </p>

              {/* WhatsApp & Social Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={getWhatsAppUrl(
                    "Hello RM Sathasivan Pillai, I have an enquiry about your showroom collections."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover:scale-110" />
                  <span>WhatsApp Showroom</span>
                </a>

                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C7A56B]/30 bg-white/5 text-[#FAF5EC] hover:bg-[#85283F] hover:border-[#85283F] hover:text-white hover:-translate-y-0.5 hover:scale-105 transition-all duration-200"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C7A56B]/30 bg-white/5 text-[#FAF5EC] hover:bg-[#85283F] hover:border-[#85283F] hover:text-white hover:-translate-y-0.5 hover:scale-105 transition-all duration-200"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Visit & Contact Column */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7A56B] mb-3">
                  Visit The Store
                </h3>
                <p className="flex items-start gap-2.5 text-sm text-[#FAF5EC]/85 leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#C7A56B] shrink-0 mt-1" />
                  <span>
                    Main Road, Kuzhithurai, near Kuzhithurai Bus Stop,
                    Kanyakumari District, Tamil Nadu 629163
                  </span>
                </p>
                <p className="flex items-center gap-2.5 text-sm text-[#FAF5EC]/80 mt-2.5">
                  <Clock className="w-4 h-4 text-[#C7A56B] shrink-0" />
                  <span>{siteConfig.contact.hours}</span>
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7A56B] mb-2">
                  Contact
                </h3>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-base font-semibold text-white hover:text-[#C7A56B] transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 text-[#C7A56B]" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7A56B] mb-4">
                  Collections
                </h3>
                <ul className="space-y-2.5 text-sm text-[#FAF5EC]/80">
                  {collectionLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-[#C7A56B] hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7A56B] mb-4">
                  Popular
                </h3>
                <ul className="space-y-2.5 text-sm text-[#FAF5EC]/80">
                  {popularLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="hover:text-[#C7A56B] hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#C7A56B] mb-4">
                  Company
                </h3>
                <ul className="space-y-2.5 text-sm text-[#FAF5EC]/80">
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="hover:text-[#C7A56B] hover:translate-x-1 inline-block transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF5EC]/65">
          <p>
            © {new Date().getFullYear()} RM Sathasivan Pillai. All rights
            reserved. Main Road, Kuzhithurai, Kanyakumari.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-[#C7A56B]/35 bg-white/5 px-4 py-2 text-xs font-semibold text-[#FAF5EC] hover:bg-[#85283F] hover:border-[#85283F] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#C7A56B] group-hover:text-white transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
