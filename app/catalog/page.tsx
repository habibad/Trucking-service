import CatalogHero from "@/components/shared/catalog/catalog-hero";
import CatalogGrid from "@/components/shared/catalog/catalog-grid";
import CTA from "@/components/shared/home/cta";

export const metadata = {
  title: "Fleet Catalog | EURO TRUCK SERVICE",
  description: "Browse our extensive catalog of heavy-duty trucks and commercial vehicles. Premium quality and reliable performance.",
};

export default function CatalogPage() {
  return (
    <main className="min-h-screen">
      <CatalogHero />
      <CatalogGrid />
      <CTA />
    </main>
  );
}
