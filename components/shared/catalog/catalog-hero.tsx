"use client";

import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";

export default function CatalogHero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-white">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-b from-white/60 via-white/40 to-white z-10" />
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2000&fit=crop')] bg-cover bg-center opacity-30 scale-105 animate-slow-zoom"
        />
      </div>

      <div className="container relative z-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.2em] text-primary uppercase bg-primary/10 border border-primary/20 rounded-full">
            Premium Fleet
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 mb-6 uppercase tracking-tight leading-tight">
            Our <span className="text-primary italic">Catalog</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-light">
            Explore our curated selection of high-performance trucks and commercial vehicles. Built for power, efficiency, and reliability.
          </p>

          {/* Quick Search/Filter Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="flex items-center bg-white border border-slate-200 rounded-2xl p-2 shadow-2xl shadow-slate-200/50">
              <div className="flex-1 flex items-center px-4">
                <Search className="size-5 text-slate-400 mr-3" />
                <input 
                  type="text" 
                  placeholder="Search by brand, model or type..." 
                  className="bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 w-full text-sm py-3"
                />
              </div>
              <button className="hidden md:flex items-center gap-2 px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-900 rounded-xl transition-all border border-slate-100 mr-2 group">
                <Filter className="size-4 group-hover:text-primary transition-colors" />
                <span className="text-sm font-semibold">Filters</span>
              </button>
              <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 transition-all active:scale-95">
                Search
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-linear-to-t from-white to-transparent z-10" />
    </section>
  );
}
