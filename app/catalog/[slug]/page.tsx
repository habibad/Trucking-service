"use client";

import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  CheckCircle2, 
  MessageSquare, 
  Download, 
  Share2,
  Calendar,
  Box,
  Wrench,
  Zap
} from "lucide-react";
import { catalogItems } from "@/lib/catalog-data";
import { Button } from "@/components/ui/button";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const item = catalogItems.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white pt-24 pb-20">
      <div className="container px-4">
        {/* Breadcrumbs / Back */}
        <div className="mb-12">
          <Link 
            href="/catalog" 
            className="group inline-flex items-center text-sm font-bold text-slate-500 hover:text-primary transition-colors"
          >
            <ChevronLeft className="size-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            BACK TO CATALOG
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Sticky Image Gallery */}
          <div className="lg:sticky lg:top-32 space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[500px] rounded-[40px] overflow-hidden bg-slate-100 shadow-2xl shadow-slate-200"
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-6 left-6">
                <span className="px-5 py-2 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-black uppercase tracking-widest rounded-full shadow-lg">
                  {item.brand}
                </span>
              </div>
            </motion.div>

            {/* Thumbnail Placeholders */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative h-24 rounded-2xl overflow-hidden bg-slate-50 border-2 border-transparent hover:border-primary transition-all cursor-pointer">
                  <Image
                    src={item.image}
                    alt={`${item.name} thumb ${i}`}
                    fill
                    className="object-cover opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-md border border-primary/20">
                  {item.type}
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                  Ref: RS-{item.id}0024
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-slate-900 leading-tight mb-6">
                {item.name}
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed max-w-xl">
                {item.description}
              </p>
            </div>

            {/* High-level specs bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-50 rounded-[32px] border border-slate-100">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Year</p>
                <div className="flex items-center gap-2">
                  <Calendar className="size-4 text-primary" />
                  <span className="text-lg font-black text-slate-900">{item.year}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Engine</p>
                <div className="flex items-center gap-2">
                  <Zap className="size-4 text-primary" />
                  <span className="text-lg font-black text-slate-900">{item.engine}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Power</p>
                <div className="flex items-center gap-2">
                  <Wrench className="size-4 text-primary" />
                  <span className="text-lg font-black text-slate-900">{item.power}</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Payload</p>
                <div className="flex items-center gap-2">
                  <Box className="size-4 text-primary" />
                  <span className="text-lg font-black text-slate-900">{item.payload}</span>
                </div>
              </div>
            </div>

            {/* Price & Primary CTA */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
              <div className="flex-1 w-full text-center sm:text-left">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Indicative Price</p>
                <p className="text-4xl font-black text-slate-900">{item.price}</p>
              </div>
              <Button size="lg" className="w-full sm:w-auto h-16 px-10 rounded-2xl text-base font-black uppercase tracking-widest gap-3 shadow-xl shadow-primary/20">
                <MessageSquare className="size-5" />
                Inquire Now
              </Button>
            </div>

            {/* Technical Specifications Section */}
            <div className="pt-10 space-y-8">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                <div className="w-8 h-1 bg-primary rounded-full" />
                Technical Specifications
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {item.specs.map((spec, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-slate-100">
                    <span className="text-sm text-slate-500 font-medium">{spec.label}</span>
                    <span className="text-sm text-slate-900 font-black">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features List */}
            <div className="pt-10 space-y-8">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                <div className="w-8 h-1 bg-primary rounded-full" />
                Key Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {item.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <CheckCircle2 className="size-5 text-green-500 shrink-0" />
                    <span className="text-sm font-bold text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Actions */}
            <div className="pt-10 flex flex-wrap gap-4">
              <Button variant="outline" className="rounded-xl font-bold gap-2">
                <Download className="size-4" />
                Full Brochure (PDF)
              </Button>
              <Button variant="outline" className="rounded-xl font-bold gap-2">
                <Share2 className="size-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
