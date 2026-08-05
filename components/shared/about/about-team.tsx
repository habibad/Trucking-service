"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const team = [
  {
    name: "Ruslan Seitov",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&fit=crop&crop=face",
    description: "20+ years in heavy vehicle engineering. Built Euro Truck Service from a single bay to a regional leader.",
  },
  {
    name: "Dmitry Korolev",
    role: "Head of Technical Operations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&fit=crop&crop=face",
    description: "European-certified mechanic with expertise in Volvo, Scania, and MAN powertrains.",
  },
  {
    name: "Aizada Nurova",
    role: "Fleet Services Manager",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=400&fit=crop&crop=face",
    description: "Manages strategic fleet accounts and ensures every client gets a tailored maintenance solution.",
  },
  {
    name: "Igor Petrov",
    role: "Parts & Supply Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&fit=crop&crop=face",
    description: "Oversees our European parts network, guaranteeing genuine components and fast availability.",
  },
];

export default function AboutTeam() {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">
            The People Behind It
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
            Meet The <br />
            <span className="text-primary">Team</span>
          </h2>
          <div className="h-2 w-20 bg-primary rounded-full mb-8" />
          <p className="text-slate-500 font-medium leading-relaxed">
            Our leadership team brings together decades of hands-on experience in automotive engineering, fleet operations, and customer service.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-[32px] border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
            >
              {/* Photo */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[9px] font-black uppercase tracking-[0.25em] text-primary block mb-2">
                  {member.role}
                </span>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-3 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
