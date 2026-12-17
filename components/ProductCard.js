import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import WishlistButton from "@/components/WishlistButton";

export default function ProductCard({ product }) {
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  return (
    <div className="group relative flex flex-col rounded-2xl bg-white border border-[#E8DFD5] overflow-hidden shadow-[0_4px_20px_-8px_rgba(16,27,80,0.08)] hover:shadow-[0_20px_40px_-14px_rgba(16,27,80,0.18)] hover:border-[#C7A56B] hover:-translate-y-1 transition-all duration-300 ease-out">
      {/* Image Container */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#F1E9DC]/65 block"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Subtle bottom gradient for polish */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101B50]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase shadow-sm ${
                product.badge === "New"
                  ? "bg-[#101B50] text-[#FAF5EC]"
                  : "bg-[#85283F] text-[#FAF5EC]"
              }`}
            >
              {product.badge}
            </span>
          )}
          {hasDiscount && product.discount > 0 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#85283F] text-[#FAF5EC] shadow-xs">
              {product.discount}% OFF
            </span>
          )}
        </div>
      </Link>

      {/* Wishlist Button */}
      <div className="absolute top-3 right-3 z-10">
        <WishlistButton productId={product.id} />
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-3 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] text-[#777584] truncate">
            {product.subcategory}
          </span>
          <span className="hidden sm:inline text-[11px] font-medium text-[#777584]/85 shrink-0">
            {product.productCode}
          </span>
        </div>

        <Link href={`/product/${product.slug}`} className="block mb-2">
          <h3 className="font-serif-display text-[16px] sm:text-[20px] font-bold text-[#101B50] group-hover:text-[#85283F] transition-colors duration-200 line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </Link>

        {/* Colour dots */}
        {product.colours && product.colours.length > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            {product.colours.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-[#E8DFD5] shadow-2xs transition-transform duration-200 group-hover:scale-105"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colours.length > 4 && (
              <span className="text-[11px] text-[#777584] font-medium">
                +{product.colours.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-2.5 sm:pt-3 border-t border-[#E8DFD5] flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-sm sm:text-lg font-bold text-[#101B50]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {hasDiscount && (
              <span className="text-[11px] sm:text-xs text-[#777584] line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-bold text-[#85283F] hover:text-[#101B50] transition-colors duration-200 shrink-0"
          >
            <span className="hidden sm:inline">View Details</span>
            <span className="sm:hidden">Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </div>
  );
}
