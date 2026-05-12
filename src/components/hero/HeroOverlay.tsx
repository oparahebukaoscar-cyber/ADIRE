"use client";
import { motion } from "framer-motion";

export default function HeroOverlay() {
  return (
    <div className="relative z-10 grid grid-cols-12 h-screen items-center px-4 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="hidden md:block col-span-1"
      >
        <h1 className="vertical-text font-editorial text-6xl tracking-tighter text-white uppercase opacity-10">
          ADIRE
        </h1>
      </motion.div>

      <div className="col-span-12 md:col-span-7 flex flex-col justify-center">
        <motion.h2
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="font-editorial text-7xl md:text-9xl text-white leading-none mb-6 tracking-tight uppercase"
        >
          ADIRE
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 1 }}
          className="font-sans text-lg text-[#F3E5AB] max-w-xl leading-relaxed"
        >
          A silent dialogue between ancient indigo and the silhouettes of tomorrow—where heritage is not just worn, but lived.
        </motion.p>

        <div className="mt-8">
          <button className="w-fit px-10 py-3 border border-[#F3E5AB] text-[#F3E5AB] hover:bg-[#F3E5AB] hover:text-black transition-all font-sans tracking-widest text-xs uppercase">
            Explore Collection
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ delay: 0.6, duration: 1.2 }}
        className="hidden lg:block col-span-4 relative aspect-[3/4] border border-white/10 p-2"
      >
        <img
          src="https://res.cloudinary.com/daekf2xyt/image/upload/v1778510373/download_-_2026-05-11T153331.058_cymsv7.jpg"
          alt="Featured Adire Art"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute -bottom-4 -left-4 bg-[#F3E5AB]/20 px-4 py-2 text-[#111] font-editorial italic text-sm shadow-sm">
          Couture Edition
        </div>
      </motion.div>
    </div>
  );
}