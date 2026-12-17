"use client";

import { useState } from "react";
import {
  Share2,
  Check,
  Ruler,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import WishlistButton from "@/components/WishlistButton";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { getWhatsAppUrl, getProductWhatsAppMessage } from "@/data/siteConfig";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function ProductDetails({
  product,
  selectedColour,
  onSelectColour,
  selectedSize,
  onSelectSize,
}) {
  const [copied, setCopied] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  const whatsappUrl = getWhatsAppUrl(
    getProductWhatsAppMessage({
      name: product.name,
      productCode: product.productCode,
      price: product.price,
      colour: selectedColour?.name || "Standard",
      size: selectedSize || "Free",
    })
  );

  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    const shareData = {
      title: `${product.name} | RM Sathasivan Pillai`,
      text: `Check out ${product.name} (${product.productCode}) at RM Sathasivan Pillai, Kuzhithurai.`,
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall through to copy link if share cancelled or unsupported
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard && shareUrl) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Ignore clipboard errors
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Category & Product Code */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_PREMIUM }}
        className="flex flex-wrap items-center justify-between gap-2"
      >
        <span className="inline-flex items-center rounded-full bg-[#F1E9DC] border border-[#E8DFD5] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#85283F]">
          {product.category} · {product.subcategory}
        </span>
        <span className="text-xs font-semibold text-[#777584] tracking-wide">
          Code: <strong className="text-[#101B50]">{product.productCode}</strong>
        </span>
      </motion.div>

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.05, ease: EASE_PREMIUM }}
        className="font-serif-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#101B50] leading-[1.12]"
      >
        {product.name}
      </motion.h1>

      {/* Price Block */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.1, ease: EASE_PREMIUM }}
        className="rounded-2xl border border-[#E8DFD5] bg-white p-5 space-y-1.5"
      >
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-serif-display text-3xl sm:text-[34px] font-bold text-[#101B50]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {hasDiscount && (
            <span className="text-lg text-[#777584] line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
          {hasDiscount && product.discount > 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, delay: 0.18, ease: EASE_PREMIUM }}
              className="inline-flex items-center rounded-full bg-[#85283F] px-3 py-0.5 text-xs font-bold text-[#FAF5EC]"
            >
              {product.discount}% OFF
            </motion.span>
          )}
        </div>
        <p className="text-xs text-[#777584]">
          Inclusive of all applicable taxes · Showroom price at Kuzhithurai
        </p>
      </motion.div>

      {/* Colour Selection */}
      {product.colours && product.colours.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#101B50]">
              Colour:{" "}
              <span className="font-semibold text-[#85283F]">
                {selectedColour?.name}
              </span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {product.colours.map((colour) => {
              const isSelected = selectedColour?.name === colour.name;
              return (
                <motion.button
                  key={colour.name}
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectColour(colour)}
                  aria-label={`Select colour ${colour.name}`}
                  aria-pressed={isSelected}
                  className={`relative group flex items-center gap-2 rounded-full border px-3.5 py-1.5 transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "border-[#85283F] bg-[#85283F]/6 ring-2 ring-[#85283F]/15"
                      : "border-[#E8DFD5] bg-white hover:border-[#C7A56B]"
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-black/15 shrink-0 transition-transform duration-200"
                    style={{ backgroundColor: colour.hex }}
                  />
                  <span className="text-xs font-semibold text-[#171B32]">
                    {colour.name}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size Selection */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[#101B50]">
              Size:{" "}
              <span className="font-semibold text-[#85283F]">
                {selectedSize}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setShowSizeGuide(true)}
              className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#85283F] hover:text-[#101B50] transition-colors cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 text-[#C7A56B] transition-transform duration-200 group-hover:rotate-12" />
              <span>Size Guide</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <motion.button
                  key={size}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectSize(size)}
                  aria-pressed={isSelected}
                  className={`relative min-w-[54px] px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? "text-[#FAF5EC] border-transparent shadow-md"
                      : "bg-white text-[#101B50] border-[#E8DFD5] hover:border-[#85283F] hover:text-[#85283F]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-size-pill"
                      transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-xl bg-[#101B50] shadow-md"
                    />
                  )}
                  <span className="relative z-10">{size}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Primary Action Buttons */}
      <div className="space-y-3 pt-2">
        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.48)] hover:shadow-[0_18px_36px_-6px_rgba(37,211,102,0.68)] hover:brightness-105 transition-all duration-200"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6" />
          <span>Check availability on WhatsApp</span>
        </motion.a>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <WishlistButton
            productId={product.id}
            variant="button"
            className="w-full"
          />

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#101B50]/25 bg-white px-5 py-3 text-sm font-semibold text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors duration-200 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#25D366]" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-[#C7A56B]" />
                <span>Share Product</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Showroom Availability Info */}
      <div className="rounded-2xl border border-[#E8DFD5] bg-[#F1E9DC]/65 p-4 space-y-2">
        <p className="flex items-start gap-2.5 text-sm font-semibold text-[#101B50]">
          <MapPin className="w-4 h-4 text-[#85283F] shrink-0 mt-0.5" />
          <span>
            Available at our RM Sathasivan Pillai Showroom, Main Road, near
            Kuzhithurai Bus Stop.
          </span>
        </p>
        <p className="flex items-start gap-2.5 text-xs text-[#777584]">
          <ShieldCheck className="w-4 h-4 text-[#C7A56B] shrink-0 mt-0.5" />
          <span>
            Tap &ldquo;Check availability on WhatsApp&rdquo; to confirm live
            in-store stock for your selected colour ({selectedColour?.name}) and
            size ({selectedSize}).
          </span>
        </p>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {showSizeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#101B50]/50 backdrop-blur-xs"
            onClick={() => setShowSizeGuide(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_PREMIUM }}
              className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E8DFD5] space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#E8DFD5] pb-4">
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-[#101B50]">
                    Showroom Size Guide
                  </h2>
                  <p className="text-xs text-[#777584]">
                    Standard Indian garment measurements for reference
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide(false)}
                  aria-label="Close size guide"
                  className="p-2 rounded-full border border-[#E8DFD5] text-[#101B50] hover:border-[#85283F] hover:text-[#85283F] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="font-bold text-[#101B50] mb-2">
                    Shirts, Kurtis &amp; Churidars (Inches)
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-[#E8DFD5]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAF5EC] text-[#101B50]">
                        <tr>
                          <th className="px-3 py-2">Size</th>
                          <th className="px-3 py-2">Chest</th>
                          <th className="px-3 py-2">Shoulder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E8DFD5] text-[#777584]">
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#101B50]">S</td>
                          <td className="px-3 py-2">38&quot;</td>
                          <td className="px-3 py-2">17&quot;</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#101B50]">M</td>
                          <td className="px-3 py-2">40&quot;</td>
                          <td className="px-3 py-2">17.5&quot;</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#101B50]">L</td>
                          <td className="px-3 py-2">42&quot;</td>
                          <td className="px-3 py-2">18.5&quot;</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#101B50]">XL</td>
                          <td className="px-3 py-2">44&quot;</td>
                          <td className="px-3 py-2">19&quot;</td>
                        </tr>
                        <tr>
                          <td className="px-3 py-2 font-bold text-[#101B50]">XXL</td>
                          <td className="px-3 py-2">46&quot;</td>
                          <td className="px-3 py-2">20&quot;</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-xl bg-[#FAF5EC] border border-[#E8DFD5] p-3.5 text-xs text-[#777584] space-y-1">
                  <p>
                    <strong className="text-[#101B50]">Sarees (Free Size):</strong>{" "}
                    Standard 5.5m drape + ~0.8m unstitched blouse fabric.
                  </p>
                  <p>
                    <strong className="text-[#101B50]">Kidswear:</strong> Sized by
                    age brackets (e.g., 2-3Y, 4-5Y, 6-7Y, 8-9Y, 10-12Y). Our team
                    can help pick the right fit via WhatsApp.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
