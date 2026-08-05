import Hero from "@/components/shared/home/hero";
import ServiceGrid from "@/components/shared/services/service-grid";
import MobileServiceSection from "@/components/shared/services/mobile-service";
import AllRepairsSection from "@/components/shared/services/all-repairs";
import CTA from "@/components/shared/home/cta";
import Brands from "@/components/shared/home/brands";

export const metadata = {
  title: "Professional Fleet Services | Euro Truck Service",
  description: "Comprehensive maintenance and repair solutions for heavy vehicles, trucks, buses, and RVs. Expert care you can trust.",
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Hero 
        badge="Elite Solutions"
        title={<>Professional <span className="text-primary">Fleet</span> <br className="hidden lg:block" /> Maintenance</>}
        description="From emergency roadside assistance to comprehensive preventive maintenance, we keep your fleet moving with precision and reliability."
        buttonText="Book a Service"
      />
      <ServiceGrid />
      <MobileServiceSection />
      <AllRepairsSection />
      <div className="py-20 bg-white">
        <Brands />
      </div>
      <CTA />
    </main>
  );
}


