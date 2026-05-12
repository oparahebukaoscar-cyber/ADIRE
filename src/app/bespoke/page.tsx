"use client";
import { motion } from "framer-motion";

export default function BespokePage() {
  return (
    <main className="pt-32 pb-24 px-8 magazine-texture min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-20">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-wura">Individual Craft</span>
          <h1 className="font-editorial text-6xl mt-4">The Atelier Journey</h1>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div className="space-y-6">
             <div className="aspect-[3/4] overflow-hidden border border-wura/20">
                <img 
                  src="https://res.cloudinary.com/daekf2xyt/image/upload/v1778510369/download_-_2026-05-11T153548.808_iqr5q8.jpg" 
                  className="w-full h-full object-cover grayscale brightness-75"
                />
             </div>
             <p className="font-sans text-xs leading-relaxed italic opacity-70 uppercase tracking-tight">
               * Our bespoke service requires 4-6 weeks for the hand-dyeing and tailoring process.
             </p>
          </div>

          <form className="flex flex-col space-y-8 font-sans">
            <input type="text" placeholder="Full Name" className="bg-transparent border-b border-elu/20 py-4 outline-none focus:border-wura" />
            <input type="email" placeholder="Email Address" className="bg-transparent border-b border-elu/20 py-4 outline-none focus:border-wura" />
            <select className="bg-transparent border-b border-elu/20 py-4 outline-none focus:border-wura uppercase text-[10px] tracking-widest">
              <option>Select Your Pattern Style</option>
              <option>Olokun (Goddess of the Sea)</option>
              <option>Irawo (The Stars)</option>
            </select>
            <textarea placeholder="Tell us your vision..." rows={4} className="bg-transparent border-b border-elu/20 py-4 outline-none focus:border-wura" />
            <button className="bg-elu text-raffia py-6 font-sans text-xs uppercase tracking-[0.3em] hover:bg-aiye transition-colors">
              Begin Consultation
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
