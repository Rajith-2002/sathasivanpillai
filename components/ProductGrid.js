"use client";

import { useState, useMemo } from "react";
import { ArrowUpDown } from "lucide-react";
import { motion } from "framer-motion";
import CategoryFilter from "@/components/CategoryFilter";
import ProductCard from "@/components/ProductCard";
import { EASE_PREMIUM } from "@/components/MotionPrimitives";

export default function ProductGrid({
  products = [],
  subcategories = [],
  initialSubcategory = "All",
}) {
  const filterOptions = ["All", ...subcategories];
  const [activeCategory, setActiveCategory] = useState(
    filterOptions.includes(initialSubcategory) ? initialSubcategory : "All"
  );
  const [sortBy, setSortBy] = useState("featured");

  const filteredAndSorted = useMemo(() => {
    const filtered =
      activeCategory === "All"
        ? products
        : products.filter(
            (p) =>
              p.subcategory === activeCategory || p.category === activeCategory
          );

    const copy = [...filtered];
    switch (sortBy) {
      case "price-low":
        copy.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        copy.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        copy.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
        break;
      default:
        copy.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return copy;
  }, [products, activeCategory, sortBy]);

  return (
    <div className="space-y-8">
      {/* Filter + Count + Sort Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E8DFD5]">
        <CategoryFilter
          categories={filterOptions}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <p className="text-sm font-medium text-[#777584]">
            Showing{" "}
            <span className="font-bold text-[#101B50]">
              {filteredAndSorted.length}
            </span>{" "}
            {filteredAndSorted.length === 1 ? "style" : "styles"}
          </p>

          <div className="relative inline-flex items-center group">
            <ArrowUpDown className="w-4 h-4 text-[#777584] group-hover:text-[#85283F] transition-colors duration-200 absolute left-3.5 pointer-events-none" />
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none rounded-full border border-[#E8DFD5] bg-white pl-9 pr-8 py-2 text-sm font-semibold text-[#101B50] hover:border-[#85283F] focus:outline-none focus:border-[#101B50] focus:ring-2 focus:ring-[#101B50]/15 transition-all duration-200 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Responsive Product Grid (2 col mobile, 3 tablet, 4-5 desktop) */}
      {filteredAndSorted.length > 0 ? (
        <motion.div
          key={`${activeCategory}-${sortBy}`}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.045 } },
          }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-3.5 sm:gap-6 xl:gap-7"
        >
          {filteredAndSorted.map((product) => (
            <motion.div
              key={product.id}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: EASE_PREMIUM },
                },
              }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <div className="rounded-3xl border border-[#E8DFD5] bg-white p-12 text-center space-y-3">
          <p className="font-serif-display text-2xl font-bold text-[#101B50]">
            No styles found in this filter
          </p>
          <p className="text-sm text-[#777584]">
            Try selecting another subcategory or view all items in this
            collection.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("All")}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#101B50] hover:bg-[#173CC5] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            Show All Styles
          </button>
        </div>
      )}
    </div>
  );
}
