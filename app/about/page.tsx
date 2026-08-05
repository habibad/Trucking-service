import { Metadata } from "next";
import AboutHero from "@/components/shared/about/about-hero";
import AboutValues from "@/components/shared/about/about-values";
import AboutHistory from "@/components/shared/about/about-history";
import AboutTeam from "@/components/shared/about/about-team";
import CTA from "@/components/shared/home/cta";
import Brands from "@/components/shared/home/brands";

export const metadata: Metadata = {
  title: "About Us | Euro Truck Service",
  description:
    "Since 2012, Euro Truck Service has been Bishkek's most trusted partner for professional truck repair and fleet maintenance. Learn our story, values, and the team behind the brand.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <AboutValues />
      <AboutHistory />
      <AboutTeam />
      <div className="py-20 bg-white">
        <Brands />
      </div>
      <CTA />
    </main>
  );
}
