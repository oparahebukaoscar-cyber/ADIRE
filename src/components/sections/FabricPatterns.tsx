"use client";
import { motion } from "framer-motion";

const patterns = [
  { img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510370/download_-_2026-05-11T153540.740_u6bz5x.jpg", name: "Original Indigo" },
  { img: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510369/download_-_2026-05-11T153548.808_iqr5q8.jpg", name: "Sun-Dried Blue" }
];

export default function FabricPatterns() {
  return (
    <section className="py-24 bg-elu text-raffia px-8 overflow-hidden">
      <div className="flex justify-between items-end mb-16">
        <h3 className="font-editorial text-5xl">The <br /> <span className="italic pl-12">Motifs</span></h3>
        <p className="font-sans text-[10px] uppercase tracking-widest max-w-[200px] text-right opacity-60">
          Every crack in the wax is a unique fingerprint of the dyer.
        </p>
      </div>
      <div className="flex space-x-8">
        {patterns.map((p, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 0.98 }}
            className="flex-none w-80 group cursor-crosshair"
          >
            <div className="relative aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
              <img src={p.img} className="w-full h-full object-cover" />
            </div>
            <p className="mt-4 font-sans text-[10px] tracking-widest uppercase">{p.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
