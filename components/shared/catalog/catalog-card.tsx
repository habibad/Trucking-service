"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Fuel, Gauge, Weight, ArrowUpRight } from "lucide-react";
import { CatalogItem } from "@/lib/catalog-data";

export default function CatalogCard({ item }: { item: CatalogItem }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Brand Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
            {item.brand}
          </span>
        </div>

        {/* Year Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/20">
            {item.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-primary text-[10px] font-black uppercase tracking-widest mb-1">
              {item.type}
            </p>
            <h3 className="text-2xl font-bold text-slate-900 group-hover:text-primary transition-colors">
              {item.name}
            </h3>
          </div>
          <Link 
            href={`/catalog/${item.slug}`}
            className="size-10 flex items-center justify-center bg-slate-50 text-slate-400 group-hover:bg-primary group-hover:text-white rounded-full transition-all duration-300"
          >
            <ArrowUpRight className="size-5" />
          </Link>
        </div>

        {/* Key Specs Grid */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
            <Gauge className="size-4 text-slate-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Power</span>
            <span className="text-xs font-black text-slate-900">{item.power}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
            <Fuel className="size-4 text-slate-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Engine</span>
            <span className="text-xs font-black text-slate-900">{item.engine}</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
            <Weight className="size-4 text-slate-400 mb-1.5" />
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Payload</span>
            <span className="text-xs font-black text-slate-900">{item.payload}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <span className="text-lg font-black text-slate-900">
            {item.price}
          </span>
          <Link 
            href={`/catalog/${item.slug}`}
            className="text-xs font-bold text-primary uppercase tracking-widest hover:underline decoration-2 underline-offset-4 transition-all"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
