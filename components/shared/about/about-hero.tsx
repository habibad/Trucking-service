"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const stats = [
  { value: "12+", label: "Years of Service" },
  { value: "9", label: "Locations" },
  { value: "500+", label: "Trucks Serviced" },
  { value: "24/7", label: "Support" },
];

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <Badge
                variant="outline"
                className="text-primary border-primary/30 bg-primary/5 font-semibold uppercase tracking-widest text-xs"
              >
                Our Story
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 uppercase tracking-tight leading-none">
                Who We{" "}
                <span className="text-primary">Are</span>
              </h1>
              <div className="h-2 w-20 bg-primary rounded-full" />
              <p className="text-lg text-slate-500 font-light leading-relaxed max-w-lg">
                Since 2012, Euro Truck Service has been Bishkek&apos;s most trusted partner for professional truck repair, fleet maintenance, and automotive care — delivering European-grade quality with a local commitment to excellence.
              </p>
              <p className="text-base text-slate-500 leading-relaxed max-w-lg">
                From a single workshop to 9 service locations, we&apos;ve grown by putting every fleet owner&apos;s uptime first. Our certified technicians work with all major European and global truck brands, using only genuine parts.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-center"
                >
                  <p className="text-3xl md:text-4xl font-black text-foreground">{value}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1 leading-tight font-semibold">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-4/3 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&fit=crop"
                alt="Euro Truck Service workshop"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-primary rounded-3xl p-5 text-white shadow-2xl">
              <p className="text-4xl font-black leading-none">12+</p>
              <p className="text-xs font-bold uppercase tracking-widest mt-1 opacity-80">Years Trusted</p>
            </div>

            {/* Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] bg-primary/10 rounded-full blur-[120px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
