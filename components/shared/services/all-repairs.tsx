"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const repairOptions = [
  "Axle Repair",
  "Coolant System",
  "Driveline Services",
  "EGR & DPF Services",
  "Engine Repair",
  "Exhaust System Repair",
  "HVAC System Repair",
  "Oil & Fluid",
  "Suspension Repair",
  "Transmission & Clutch Repair",
  "After treatment system repairs",
  "Body and fabrication",
];

export default function AllRepairsSection() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left Side: Header */}
          <div className="lg:w-1/3">
            <span className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">
              Full Spectrum Repairs
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
              All Repair <br />
              <span className="text-primary">Options</span>
            </h2>
            <div className="h-2 w-20 bg-primary rounded-full mb-8" />
            <p className="text-slate-500 font-medium leading-relaxed">
              We offer a comprehensive range of repair options for every major system in your fleet. No matter the complexity, our specialized teams are equipped to handle it.
            </p>
          </div>

          {/* Right Side: Repair List Grid */}
          <div className="lg:w-2/3 w-full grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
            {repairOptions.map((option, index) => (
              <motion.div
                key={option}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="group flex items-center justify-between py-5 border-b border-slate-50 hover:border-primary/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="size-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Check className="size-4 text-slate-400 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-lg font-bold text-slate-700 group-hover:text-slate-900 transition-colors">
                    {option}
                  </span>
                </div>
                
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                    Available
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
