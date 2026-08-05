"use client";

import { motion } from "framer-motion";
import { 
  ArrowUpToLine, 
  Truck, 
  Home, 
  Zap, 
  Bus, 
  Construction, 
  LifeBuoy, 
  ClipboardCheck, 
  ShieldCheck, 
  Navigation, 
  FileText,
  ArrowRight
} from "lucide-react";

const services = [
  {
    title: "Lift Gate Repair",
    description: "Expert maintenance and repair for all hydraulic lift systems ensuring safe cargo handling.",
    icon: ArrowUpToLine,
    color: "bg-blue-500",
  },
  {
    title: "Heavy Towing",
    description: "24/7 heavy-duty towing services for semi-trucks, buses, and large commercial vehicles.",
    icon: Truck,
    color: "bg-red-500",
  },
  {
    title: "RV & Motorhome Repair",
    description: "Specialized care for recreational vehicles, from engine diagnostics to chassis maintenance.",
    icon: Home,
    color: "bg-emerald-500",
  },
  {
    title: "General Diesel Repair",
    description: "Comprehensive diesel engine diagnostics, overhauls, and fuel system optimizations.",
    icon: Zap,
    color: "bg-amber-500",
  },
  {
    title: "Bus & Coach Services",
    description: "Dedicated maintenance programs for transit, school, and charter bus fleets.",
    icon: Bus,
    color: "bg-indigo-500",
  },
  {
    title: "Heavy Equipment Repair",
    description: "On-site and shop repairs for construction, agricultural, and industrial machinery.",
    icon: Construction,
    color: "bg-orange-500",
  },
  {
    title: "Roadside Assistance",
    description: "Rapid response emergency repairs to get your vehicle back on the road safely.",
    icon: LifeBuoy,
    color: "bg-rose-500",
  },
  {
    title: "Aerial & ANSI Inspections",
    description: "Certified safety inspections for aerial lifts, boom trucks, and specialized equipment.",
    icon: ClipboardCheck,
    color: "bg-cyan-500",
  },
  {
    title: "Preventive Maintenance",
    description: "Scheduled maintenance plans designed to reduce downtime and extend fleet life.",
    icon: ShieldCheck,
    color: "bg-teal-500",
  },
  {
    title: "Mobile Repair Units",
    description: "Fully equipped mobile workshops that bring our expert technicians directly to you.",
    icon: Navigation,
    color: "bg-violet-500",
  },
  {
    title: "DOT/BIT Inspections",
    description: "State-mandated safety inspections to ensure full compliance with federal regulations.",
    icon: FileText,
    color: "bg-slate-700",
  },
];

export default function ServiceGrid() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-6">
            Comprehensive <span className="text-primary">Service</span> List
          </h2>
          <div className="h-2 w-20 bg-primary rounded-full mb-8" />
          <p className="text-lg text-slate-500 leading-relaxed">
            We offer a full spectrum of heavy-duty vehicle solutions. Our certified technicians use state-of-the-art equipment to deliver precision results every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group relative p-8 bg-white rounded-[32px] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
            >
              <div className={`size-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 shadow-lg shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className="size-7 text-white" />
              </div>
              
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                {service.description}
              </p>

              <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-primary transition-all">
                Learn More
                <ArrowRight className="size-3 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Decorative corner element */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity">
                <service.icon className="size-20 text-slate-900" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
