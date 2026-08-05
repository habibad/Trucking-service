"use client";

import { motion } from "framer-motion";
import { Truck, MapPin, Clock, Phone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function MobileServiceSection() {
  return (
    <section className="py-24 overflow-hidden bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">
                On-Site Solutions
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-none mb-6">
                Mobile <span className="text-primary">Repair</span> <br />
                Fleet
              </h2>
              <div className="h-1.5 w-24 bg-primary rounded-full mb-8" />
              <p className="text-lg text-slate-500 font-light leading-relaxed max-w-xl">
                Can&apos;t make it to our shop? Our fully-equipped mobile service units are ready to bring the repair shop directly to your location. We minimize your downtime by providing high-quality repairs wherever you are.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="size-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1 uppercase tracking-wider text-sm">Rapid Response</h4>
                  <p className="text-slate-500 text-xs font-medium">Average 60-minute arrival time for emergencies.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="size-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold mb-1 uppercase tracking-wider text-sm">Wide Coverage</h4>
                  <p className="text-slate-500 text-xs font-medium">Serving all major routes in our service areas.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <Button size="lg" className="h-16 px-10 rounded-2xl text-base font-black uppercase tracking-widest gap-3 shadow-2xl shadow-primary/30">
                <Phone className="size-5" />
                Call for Mobile Service
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-video rounded-[40px] overflow-hidden border-8 border-white shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=1200&fit=crop"
                alt="Mobile Repair Truck"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 p-6 bg-primary rounded-3xl text-white shadow-2xl">
                <Truck className="size-10 mb-4" />
                <p className="text-2xl font-black uppercase leading-tight">24/7 Dispatch <br />Available</p>
              </div>
            </div>
            
            {/* Background glowing orb */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] bg-primary/10 rounded-full blur-[120px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
