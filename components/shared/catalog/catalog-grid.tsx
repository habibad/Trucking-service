"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { catalogItems } from "@/lib/catalog-data";
import CatalogCard from "./catalog-card";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

export default function CatalogGrid() {
  const [filter, setFilter] = useState("All");
  const brands = ["All", ...new Set(catalogItems.map(item => item.brand))];

  const filteredItems = filter === "All" 
    ? catalogItems 
    : catalogItems.filter(item => item.brand === filter);

  return (
    <section className="py-20 bg-slate-50 ">
      <div className="container mx-auto px-4">
        {/* Filters Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-4 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setFilter(brand)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap ${
                  filter === brand
                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                    : "bg-white text-slate-500 border border-slate-200 hover:border-primary/50 hover:text-primary"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:border-primary transition-all">
              <SlidersHorizontal className="size-4" />
              Sort By
              <ChevronDown className="size-4 ml-1" />
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing <span className="text-slate-900 font-bold">{filteredItems.length}</span> fleet units
          </p>
          <div className="h-px flex-1 mx-6 bg-slate-200 hidden md:block" />
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <CatalogCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-slate-500 text-lg">No vehicles found matching your criteria.</p>
            <button 
              onClick={() => setFilter("All")}
              className="mt-4 text-primary font-bold uppercase tracking-widest text-sm hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
