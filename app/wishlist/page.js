"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ArrowRight, Sparkles, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Breadcrumb from "@/components/Breadcrumb";
import { useWishlist } from "@/hooks/useWishlist";
import { products } from "@/data/products";
import { getWhatsAppUrl, getProductWhatsAppMessage } from "@/data/siteConfig";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { EASE_PREMIUM, ScrollReveal } from "@/components/MotionPrimitives";

export default function WishlistPage() {
  const { wishlistIds, isLoaded, removeFromWishlist } = useWishlist();
  const [removedNotice, setRemovedNotice] = useState("");

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleRemove = (product) => {
    removeFromWishlist(product.id);
    setRemovedNotice(`Removed "${product.name}" from your wishlist.`);
    setTimeout(() => setRemovedNotice(""), 2600);
  };

  return (
    <div className="bg-[#FAF5EC] min-h-[70vh]">
      <div className="site-container pt-6 pb-20">
        <div className="mb-6">
          <Breadcrumb items={[{ label: "Wishlist" }]} />
        </div>

        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8DFD5]">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#85283F]">
                Saved Styles
              </span>
              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#101B50]">
                Your Wishlist
              </h1>
              <p className="text-sm sm:text-base text-[#777584]">
                Keep your favourite sarees, shirts, kidswear, and wedding looks
                in one place and check availability directly on WhatsApp.
              </p>
            </div>

            {isLoaded && savedProducts.length > 0 && (
              <span className="inline-flex items-center rounded-full border border-[#E8DFD5] bg-white px-4 py-2 text-sm font-semibold text-[#101B50]">
                {savedProducts.length}{" "}
                {savedProducts.length === 1 ? "saved item" : "saved items"}
              </span>
            )}
          </div>
        </ScrollReveal>

        {/* Animated Removal Confirmation */}
        <AnimatePresence>
          {removedNotice && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              role="status"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#101B50] text-[#FAF5EC] border border-[#C7A56B]/40 px-4 py-2 text-xs sm:text-sm font-semibold shadow-md"
            >
              <Check className="w-4 h-4 text-[#C7A56B] shrink-0" />
              <span>{removedNotice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading skeleton */}
        {!isLoaded && (
          <div className="py-16 text-center text-sm text-[#777584]">
            Loading your saved styles...
          </div>
        )}

        {/* Saved Items Grid with AnimatePresence exit animation */}
        {isLoaded && savedProducts.length > 0 && (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {savedProducts.map((product) => {
                const defaultColour =
                  product.colours?.[0]?.name || "Standard";
                const defaultSize = product.sizes?.[0] || "Free";
                const waUrl = getWhatsAppUrl(
                  getProductWhatsAppMessage({
                    name: product.name,
                    productCode: product.productCode,
                    price: product.price,
                    colour: defaultColour,
                    size: defaultSize,
                  })
                );

                return (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                    className="group flex flex-col rounded-2xl bg-white border border-[#E8DFD5] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C7A56B] hover:-translate-y-1 transition-all duration-300"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1E9DC]"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </Link>

                    <div className="p-5 flex flex-col flex-1 space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#777584] mb-1">
                          <span className="uppercase tracking-wider font-semibold">
                            {product.category} · {product.subcategory}
                          </span>
                          <span>{product.productCode}</span>
                        </div>
                        <Link href={`/product/${product.slug}`}>
                          <h2 className="font-serif-display text-xl font-bold text-[#101B50] group-hover:text-[#85283F] transition-colors">
                            {product.name}
                          </h2>
                        </Link>
                        <div className="flex items-baseline gap-2 mt-1.5">
                          <span className="text-lg font-bold text-[#101B50]">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="text-xs text-[#777584] line-through">
                              ₹{product.originalPrice.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-auto space-y-2.5 pt-3 border-t border-[#E8DFD5]">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/wa w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:shadow-[0_8px_20px_-4px_rgba(37,211,102,0.55)] hover:-translate-y-0.5 transition-all duration-200"
                        >
                          <WhatsAppIcon className="w-4 h-4 transition-transform duration-200 group-hover/wa:scale-110" />
                          <span>Check availability on WhatsApp</span>
                        </a>

                        <div className="flex items-center gap-2">
                          <Link
                            href={`/product/${product.slug}`}
                            className="group/view flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#101B50]/25 bg-white px-4 py-2 text-xs font-bold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors"
                          >
                            <span>View Details</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/view:translate-x-1" />
                          </Link>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.94 }}
                            onClick={() => handleRemove(product)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E8DFD5] bg-white px-4 py-2 text-xs font-semibold text-[#777584] hover:border-[#85283F] hover:text-[#85283F] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty Wishlist State */}
        {isLoaded && savedProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="mt-12 rounded-3xl border border-[#E8DFD5] bg-white px-6 py-16 text-center max-w-2xl mx-auto space-y-5 shadow-xs"
          >
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 mx-auto rounded-full bg-[#F1E9DC] border border-[#C7A56B]/50 flex items-center justify-center text-[#85283F]"
            >
              <Heart className="w-8 h-8" />
            </motion.div>
            <div className="space-y-2">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#101B50]">
                Your wishlist is currently empty
              </h2>
              <p className="text-sm sm:text-base text-[#777584] max-w-md mx-auto">
                Tap the heart icon on any saree, shirt, kidswear, or wedding
                outfit to save it here for your showroom visit.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/women"
                className="inline-flex items-center gap-2 rounded-full bg-[#101B50] hover:bg-[#173CC5] px-6 py-3 text-sm font-semibold text-white shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-[#C7A56B]" />
                <span>Explore Women</span>
              </Link>
              <Link
                href="/men"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-5 py-3 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Men</span>
              </Link>
              <Link
                href="/kids"
                className="inline-flex items-center gap-2 rounded-full border border-[#E8DFD5] bg-white px-5 py-3 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Kids</span>
              </Link>
              <Link
                href="/wedding"
                className="inline-flex items-center gap-2 rounded-full bg-[#85283F] hover:bg-[#6E1F33] px-5 py-3 text-sm font-semibold text-[#FAF5EC] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Wedding Edit</span>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
