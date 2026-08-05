export interface CatalogItem {
  id: string;
  slug: string;
  name: string;
  brand: string;
  type: string;
  year: number;
  engine: string;
  power: string;
  payload: string;
  price?: string;
  image: string;
  description: string;
  features: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const catalogItems: CatalogItem[] = [
  {
    id: "1",
    slug: "volvo-fh16",
    name: "Volvo FH16",
    brand: "Volvo",
    type: "Heavy Duty",
    year: 2024,
    engine: "D16K",
    power: "750 HP",
    payload: "100 Tons",
    price: "From $180,000",
    image: "/images/catalog/volvo-fh16.png",
    description: "The ultimate power player. Engineered for the toughest tasks on the road, the Volvo FH16 combines extreme performance with premium comfort.",
    features: ["I-Shift Gearbox", "Volvo Dynamic Steering", "Reinforced Chassis", "Luxury Sleeper Cab"],
    specs: [
      { label: "Engine Displacement", value: "16.1 Liters" },
      { label: "Max Torque", value: "3550 Nm" },
      { label: "Fuel Capacity", value: "900 Liters" },
      { label: "Transmission", value: "Automatic I-Shift" },
    ],
  },
  {
    id: "2",
    slug: "scania-s-series",
    name: "Scania S-Series",
    brand: "Scania",
    type: "Long Haul",
    year: 2024,
    engine: "V8 DC16",
    power: "730 HP",
    payload: "80 Tons",
    price: "From $175,000",
    image: "/images/catalog/scania-s.png",
    description: "Setting the standard in long-distance haulage. The S-series cabin offers flat floor convenience and unmatched visibility.",
    features: ["Opticruise", "Retarder 4100D", "Flat Floor Cabin", "Advanced Driver Support"],
    specs: [
      { label: "Engine Displacement", value: "16.4 Liters" },
      { label: "Max Torque", value: "3500 Nm" },
      { label: "Axle Configuration", value: "6x2" },
      { label: "Wheelbase", value: "3950 mm" },
    ],
  },
  {
    id: "3",
    slug: "mercedes-actros",
    name: "Mercedes-Benz Actros",
    brand: "Mercedes-Benz",
    type: "Technology",
    year: 2023,
    engine: "OM 473",
    power: "625 HP",
    payload: "75 Tons",
    price: "From $165,000",
    image: "/images/catalog/mercedes-actros.png",
    description: "Intelligence meets efficiency. The Actros leads with MirrorCam technology and Predictive Powertrain Control for maximum fuel savings.",
    features: ["MirrorCam", "Active Drive Assist 2", "Multimedia Cockpit", "Predictive Powertrain Control"],
    specs: [
      { label: "Engine Displacement", value: "15.6 Liters" },
      { label: "Max Torque", value: "3000 Nm" },
      { label: "Emission Standard", value: "Euro 6e" },
      { label: "Cab Type", value: "GigaSpace" },
    ],
  },
  {
    id: "4",
    slug: "man-tgx",
    name: "MAN TGX",
    brand: "MAN",
    type: "Reliability",
    year: 2024,
    engine: "D3876",
    power: "640 HP",
    payload: "85 Tons",
    price: "From $160,000",
    image: "/images/catalog/man-tgx.png",
    description: "The professional choice for efficiency. Known for its robust build and driver-centric ergonomic design.",
    features: ["MAN TipMatic", "SmartSelect Navigation", "High-Performance Braking", "Ergonomic Driver Workspace"],
    specs: [
      { label: "Engine Displacement", value: "15.2 Liters" },
      { label: "Max Torque", value: "3000 Nm" },
      { label: "Payload Capacity", value: "85,000 kg" },
      { label: "Safety Systems", value: "Lane Guard System" },
    ],
  },
  {
    id: "5",
    slug: "daf-xg-plus",
    name: "DAF XG+",
    brand: "DAF",
    type: "Comfort",
    year: 2024,
    engine: "PACCAR MX-13",
    power: "530 HP",
    payload: "65 Tons",
    price: "From $155,000",
    image: "/images/catalog/daf-xg.png",
    description: "A new generation of trucking. The XG+ offers the largest cabin space in the industry with optimized aerodynamics.",
    features: ["Extended Cabin", "Direct Vision System", "Full LED Lighting", "Integrated Cooling Unit"],
    specs: [
      { label: "Engine Displacement", value: "12.9 Liters" },
      { label: "Max Torque", value: "2700 Nm" },
      { label: "Cabin Volume", value: "12.5 m³" },
      { label: "Aerodynamics", value: "Optimized Curved Windshield" },
    ],
  },
  {
    id: "6",
    slug: "renault-t-high",
    name: "Renault T-High",
    brand: "Renault",
    type: "Efficiency",
    year: 2023,
    engine: "DE13",
    power: "520 HP",
    payload: "60 Tons",
    price: "From $150,000",
    image: "/images/catalog/renault-t.png",
    description: "Reliable, robust, and ready for work. The Renault T-High is built for durability and ease of maintenance in demanding conditions.",
    features: ["Flat Floor", "Roadpad+ System", "Anti-Intrusion Alarm", "Fuel Eco Pack"],
    specs: [
      { label: "Engine Displacement", value: "12.8 Liters" },
      { label: "Max Torque", value: "2550 Nm" },
      { label: "Drive System", value: "4x2" },
      { label: "Suspension", value: "Air Suspension Rear" },
    ],
  },
];
