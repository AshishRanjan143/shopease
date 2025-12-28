// app/brands/page.tsx
import React from "react";
import Image from "next/image";

const brands = [
  { name: "Nike", image: "/brands/nike.jpg" },
  { name: "Adidas", image: "/brands/adidas.jpg" },
  { name: "Zara", image: "/brands/zara.jpg" },
  { name: "H&M", image: "/brands/hm.jpg" },
  { name: "Pantaloons", image: "/brands/pantaloons.jpg" },
  { name: "Reliance Trends", image: "/brands/reliance.jpg" },
  { name: "Shoppers Stop", image: "/brands/shoppersstop.jpg" },
  { name: "FabIndia", image: "/brands/fabindia.jpg" },
  { name: "Puma", image: "/brands/puma.jpg" },
  { name: "Arrow", image: "/brands/arrow.jpg" },
  { name: "Van Heusen", image: "/brands/vanheusen.jpg" },
  { name: "Biba", image: "/brands/biba.jpg" },
  { name: "Levi's", image: "/brands/levis.jpg" },
  { name: "Max", image: "/brands/max.jpg" },
  { name: "Westside", image: "/brands/westside.jpg" },
];

export default function BrandsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Brands in Wave Mall
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300"
          >
            <Image
              src={brand.image}
              alt={brand.name}
              width={400}
              height={250}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold text-center text-gray-700">
                {brand.name}
              </h2>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
