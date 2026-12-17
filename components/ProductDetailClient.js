"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ProductGallery from "@/components/ProductGallery";
import ProductDetails from "@/components/ProductDetails";
import ProductCard from "@/components/ProductCard";
import {
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import {
  recordRecentlyViewed,
  useRecentlyViewedIds,
} from "@/hooks/useWishlist";
import { products as allProducts } from "@/data/products";

const categorySlugMap = {
  Women: "/women",
  Men: "/men",
  Kids: "/kids",
  Wedding: "/wedding",
};

export default function ProductDetailClient({ product, relatedProducts }) {
  const defaultColour = product.colours?.[0] || {
    name: "Standard",
    hex: "#101B50",
  };
  const defaultSize = product.sizes?.[0] || "Free";

  const [selectedColour, setSelectedColour] = useState(defaultColour);
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const recentIds = useRecentlyViewedIds();

  useEffect(() => {
    recordRecentlyViewed(product.id);
  }, [product.id]);

  const recentlyViewed = useMemo(() => {
    return recentIds
      .filter((id) => id !== product.id)
      .map((id) => allProducts.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 4);
  }, [recentIds, product.id]);

  const handleColourChange = (colour) => {
    setSelectedColour(colour);
    if (colour.image) {
      setActiveImage(colour.image);
    }
  };

  const allGalleryImages = [
    ...product.images,
    ...(product.colours?.map((c) => c.image).filter(Boolean) || []),
  ];

  return (
    <div className="bg-[#FAF5EC]">
      <div className="site-container pt-6 pb-16 sm:pb-24">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb
            items={[
              {
                label: product.category,
                href: categorySlugMap[product.category] || "/",
              },
              { label: product.name },
            ]}
          />
        </div>

        {/* Two-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: Gallery */}
          <div className="lg:col-span-6">
            <ProductGallery
              images={allGalleryImages}
              activeImage={activeImage}
              onSelectImage={setActiveImage}
              productName={product.name}
              productId={product.id}
              badge={product.badge}
            />
          </div>

          {/* RIGHT: Information & Actions */}
          <div className="lg:col-span-6">
            <ProductDetails
              product={product}
              selectedColour={selectedColour}
              onSelectColour={handleColourChange}
              selectedSize={selectedSize}
              onSelectSize={setSelectedSize}
            />
          </div>
        </div>

        {/* Additional Product Details */}
        <ScrollReveal className="mt-16 pt-12 border-t border-[#E8DFD5] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-[#E8DFD5] bg-white p-6 space-y-2 md:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#85283F]">
              Product Description
            </h2>
            <p className="text-sm sm:text-base text-[#171B32] leading-relaxed">
              {product.description}
            </p>
            <p className="text-xs text-[#777584] pt-2">
              * Representative product imagery; visit our showroom or message on
              WhatsApp to verify exact weave, border pattern, and live stock.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8DFD5] bg-white p-6 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#85283F]">
              Fabric Details
            </h2>
            <p className="text-sm text-[#777584] leading-relaxed">
              {product.fabricDetails}
            </p>
            {product.colours && product.colours.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold text-[#101B50] block mb-1">
                  Available Shades:
                </span>
                <p className="text-xs text-[#777584]">
                  {product.colours.map((c) => c.name).join(" · ")}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E8DFD5] bg-white p-6 space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#85283F]">
              Care Instructions
            </h2>
            <p className="text-sm text-[#777584] leading-relaxed">
              {product.careInstructions}
            </p>
          </div>
        </ScrollReveal>

        {/* Related Products */}
        {relatedProducts && relatedProducts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E8DFD5]">
            <ScrollReveal>
              <div className="flex items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                    You May Also Like
                  </span>
                  <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#101B50] mt-1">
                    More from {product.category}
                  </h2>
                </div>
                <Link
                  href={categorySlugMap[product.category] || "/"}
                  className="text-sm font-bold text-[#85283F] hover:text-[#101B50] transition-colors"
                >
                  View Collection →
                </Link>
              </div>
            </ScrollReveal>

            <StaggerGrid
              stagger={0.06}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6"
            >
              {relatedProducts.map((item) => (
                <StaggerItem key={item.id}>
                  <ProductCard product={item} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>
        )}

        {/* Recently Viewed Products */}
        {recentlyViewed.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#E8DFD5]">
            <ScrollReveal>
              <div className="mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#85283F]">
                  Your Browsing History
                </span>
                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#101B50] mt-1">
                  Recently Viewed
                </h2>
              </div>
            </ScrollReveal>

            <StaggerGrid
              stagger={0.06}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6"
            >
              {recentlyViewed.map((item) => (
                <StaggerItem key={item.id}>
                  <ProductCard product={item} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </section>
        )}
      </div>
    </div>
  );
}
