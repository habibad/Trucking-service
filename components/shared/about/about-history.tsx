"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check } from "lucide-react";

const milestones = [
  { year: "2012", title: "Founded in Bishkek", description: "Started as a single truck repair bay with 3 technicians and a vision for European-grade service." },
  { year: "2015", title: "First Expansion", description: "Opened our second location and introduced the used spare parts catalog sourced directly from European suppliers." },
  { year: "2018", title: "Fleet Partnerships", description: "Secured long-term maintenance contracts with 20+ regional logistics companies." },
  { year: "2020", title: "Car Wash & Accessories", description: "Launched specialized truck wash facilities and a full accessories store at our flagship location." },
  { year: "2022", title: "9 Locations Milestone", description: "Reached 9 service centers across the region with over 150 certified technicians on staff." },
  { year: "2025+", title: "Digital Fleet Management", description: "Introduced a digital fleet management system for real-time service tracking and predictive maintenance." },
];

export default function AboutHistory() {
  return (
    <section className="py-24 overflow-hidden bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative lg:sticky lg:top-28"
          >
            <div className="relative aspect-3/4 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&fit=crop"
                alt="Euro Truck Service history"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-white font-black text-3xl uppercase leading-tight">
                  A Decade of <br />
                  <span className="text-primary">Driving Trust</span>
                </p>
              </div>
            </div>
            {/* Glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[400px] bg-primary/10 rounded-full blur-[100px]" />
          </motion.div>

          {/* Right: Timeline */}
          <div>
            <span className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
              Built on <br />
              <span className="text-primary">Experience</span>
            </h2>
            <div className="h-2 w-20 bg-primary rounded-full mb-12" />

            <div className="relative space-y-0 pl-8 border-l-2 border-slate-100">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative pb-10 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[-41px] flex items-center justify-center size-8 rounded-full bg-white border-2 border-slate-200 group-hover:border-primary group-hover:bg-primary/10 transition-all duration-300">
                    <Check className="size-4 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>

                  <div className="group hover:bg-slate-50 rounded-2xl p-5 -ml-5 transition-all duration-300">
                    <span className="text-[10px] font-black uppercase tracking-[0.25em] text-primary block mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 group-hover:text-primary transition-colors">
                      {milestone.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">
                      {milestone.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
