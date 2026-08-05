"use client";

import { motion } from "framer-motion";
import { Shield, Award, Users, Wrench, Clock, MapPin } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every repair and inspection is performed to the highest safety standards, ensuring your drivers and cargo are always protected.",
    color: "bg-blue-500",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description: "Our technicians hold European certifications and undergo continuous training to stay ahead of the latest truck technologies.",
    color: "bg-amber-500",
  },
  {
    icon: Users,
    title: "Client Partnership",
    description: "We build long-term relationships with fleet owners, providing dedicated account managers and tailored maintenance plans.",
    color: "bg-emerald-500",
  },
  {
    icon: Wrench,
    title: "Genuine Parts Only",
    description: "We source directly from European manufacturers and authorized distributors — no compromises on quality or authenticity.",
    color: "bg-rose-500",
  },
  {
    icon: Clock,
    title: "Minimal Downtime",
    description: "Our streamlined workflows and large parts inventory mean faster turnaround times so your fleet stays on the road.",
    color: "bg-violet-500",
  },
  {
    icon: MapPin,
    title: "9 Locations",
    description: "Strategically placed service centers across the region to ensure convenient access wherever your fleet operates.",
    color: "bg-cyan-500",
  },
];

export default function AboutValues() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">
            What Drives Us
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
            Our Core <br />
            <span className="text-primary">Values</span>
          </h2>
          <div className="h-2 w-20 bg-primary rounded-full mb-8" />
          <p className="text-slate-500 font-medium leading-relaxed">
            Everything we do is grounded in a set of principles that have guided us since day one. These aren&apos;t just words — they&apos;re the commitments we make to every customer.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {values.map((val, index) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative p-8 bg-white rounded-[32px] border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
            >
              <div
                className={`size-14 rounded-2xl ${val.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}
              >
                <val.icon className="size-7 text-white" />
              </div>

              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                {val.title}
              </h3>

              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                {val.description}
              </p>

              {/* Decorative corner icon */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity">
                <val.icon className="size-20 text-slate-900" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
