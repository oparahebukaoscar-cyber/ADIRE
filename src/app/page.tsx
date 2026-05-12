"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Instagram, Twitter, Facebook, Tag } from "lucide-react";
import VideoBackground from "@/components/hero/VideoBackground";
import { products } from "@/data/products";

// --- REFINED RIBBON MARQUEE ---
const RibbonMarquee = ({ text, bg, textColor = "text-white", rotate = 0 }: { text: string, bg: string, textColor?: string, rotate?: number }) => (
  <div 
    className="relative z-20 w-full overflow-hidden py-4 shadow-xl border-y border-white/10" 
    style={{ backgroundColor: bg, transform: `rotate(${rotate}deg) scale(1.05)` }}
  >
    <motion.div
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="flex whitespace-nowrap"
    >
      {Array(8).fill(text).map((t, i) => (
        <span key={i} className={`text-[12px] tracking-[0.6em] uppercase font-bold px-12 ${textColor}`}>
          {t} •
        </span>
      ))}
    </motion.div>
  </div>
);

export default function Home() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const featuredGroups = [
    { label: "Bridal Outfits Cultural", key: "Bridal", bg: "#800020", marqueeText: "ROYAL BRIDAL • HERITAGE" },
    { label: "Grooms Side", key: "Groom", bg: "#002366", marqueeText: "THE NOBLE GROOM • TRADITION" },
    { label: "Classic Adire", key: "Adire", bg: "#013220", marqueeText: "ESSENTIAL ADIRE • TIMELESS" },
    { label: "Cultural Beads", key: "Beads", bg: "#C5A059", marqueeText: "ANCESTRAL BEADS • LUXURY" },
  ];

  // Box styles for product "color juggling"
  const boxStyles = [
    { bg: "bg-[#002366]/5", border: "border-[#002366]/20" },
    { bg: "bg-[#013220]/5", border: "border-[#013220]/20" },
    { bg: "bg-[#5D4037]/5", border: "border-[#5D4037]/20" },
    { bg: "bg-white", border: "border-elu/10" },
  ];

  return (
    <main className="bg-[#FCFAF2] w-full max-w-full overflow-x-hidden selection:bg-[#C5A059] selection:text-white">
      
      {/* SECTION 1: HERO - Enhanced with Floating Heritage Image */}
      <section className="relative h-[110vh] w-full flex items-center justify-center overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0">
          <VideoBackground />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FCFAF2]" />
        </motion.div>

        <div className="relative z-10 w-full max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Hero Text Content */}
          <div className="text-center md:text-left space-y-6 flex-1">
            <motion.span 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="block text-[11px] tracking-[1.2em] uppercase text-white/80 mb-6"
            >
              Aso-Oke • Adire • Heritage
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              className="font-editorial text-[12vw] md:text-[10rem] leading-[0.8] tracking-tighter break-words drop-shadow-2xl"
            >
              <span className="text-white">A</span>
              <span className="text-yellow-400">D</span>
              <span className="text-green-500">I</span>
              <span className="text-yellow-400">R</span>
              <span className="text-white">E</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="text-white font-sans text-[10px] md:text-sm tracking-[0.4em] uppercase max-w-xl leading-relaxed mt-4 break-words"
            >
              Ancestral <span className="text-green-400 font-bold">heritage</span> 
              <span className="italic text-yellow-400 px-2">re-imagined</span> 
              through modernized <span className="text-green-400 font-bold">stitches</span>.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center gap-6 mt-12"
            >
              <Link href="/collections" className="w-full sm:w-auto px-12 py-5 bg-white text-black text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-yellow-400 transition-all duration-500 shadow-xl">
                Shop The Collection
              </Link>
              <Link href="/collections" className="w-full sm:w-auto px-12 py-5 border border-white/30 text-white text-[10px] tracking-[0.3em] uppercase backdrop-blur-md hover:bg-white/10 transition-all">
                Bespoke Process
              </Link>
            </motion.div>
          </div>

          {/* NEW: Floating Heritage Image Beside Hero Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="hidden lg:block relative w-80 aspect-[3/4] border-[12px] border-white shadow-2xl z-20 overflow-hidden"
          >
            <img 
              src="https://res.cloudinary.com/daekf2xyt/image/upload/v1778510373/download_-_2026-05-11T153331.058_cymsv7.jpg" 
              className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[2s]"
              alt="Heritage Sculpture Overlay"
            />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-[10px] tracking-widest uppercase"
        >
          Scroll
        </motion.div>
      </section>

      {/* SECTION 2: EDITORIAL CRAFT */}
      <section className="py-32 px-4 md:px-12 lg:px-24">
          <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-20 items-center">
          <div className="space-y-8">
            <h2 className="font-editorial text-6xl md:text-8xl text-elu leading-[0.9]">
              The Art of <br /><span className="italic text-yellow-600 font-light">The Thread</span>
            </h2>
            <p className="text-elu/70 text-lg max-w-md leading-relaxed">
              Every garment is a narrative of identity. We combine the indigo-dyed brilliance of Adire with the structural royalty of Aso-Oke to create pieces that don't just dress a body, but announce a legacy.
            </p>
            <Link href="/collections" className="inline-flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase font-bold text-elu hover:text-yellow-600 transition-colors">
              Explore the Archive <ArrowRight size={16} />
            </Link>
          </div>
          <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden shadow-2xl border-[1px] border-black/5">
             <img src="https://res.cloudinary.com/daekf2xyt/image/upload/v1778510371/AFRICAN_ART_argoaj.jpg" className="w-full h-full object-cover" alt="Art" />
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED COLLECTIONS (THEMED SECTIONS) */}
      <section className="pb-40">
        {featuredGroups.map((group, idx) => {
          const items = products.filter(p => p.category.toLowerCase().includes(group.key.toLowerCase())).slice(0, 4);

          return (
            <div key={group.key} className="mb-32">
              <RibbonMarquee 
                text={group.marqueeText} 
                bg={group.bg} 
                rotate={idx % 2 === 0 ? -1 : 1} 
              />
              
              <div className="w-full max-w-[1400px] mx-auto px-4 md:px-12 mt-20">
                <div className="flex justify-between items-end mb-12 border-b border-elu/5 pb-6">
                  <h3 className="font-editorial text-3xl md:text-5xl text-elu uppercase">{group.label}</h3>
                  <Link href="/collections" className="text-[10px] tracking-widest uppercase border-b border-elu/20 pb-1 hover:border-elu transition-all">View Full Archive</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-10">
                  {items.map((p, pIdx) => {
                    const style = boxStyles[pIdx % 4];
                    return (
                      <motion.div key={p.id} whileHover={{ y: -10 }} className="group">
                        {/* LUXURY DYNAMIC BOX FRAME (Matches Collections Page) */}
                        <div className={`relative aspect-[2/3] ${style.bg} border ${style.border} p-4 md:p-8 shadow-sm group-hover:shadow-2xl transition-all duration-500 overflow-hidden flex items-center justify-center`}>
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="max-w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105" 
                          />
                          {/* Sale Tag */}
                          <div className="absolute top-4 right-4 bg-[#C5A059] text-white text-[8px] font-bold px-2 py-1 flex items-center gap-1 shadow-lg">
                            <Tag size={10} />
                            <span>LIMITED</span>
                          </div>
                        </div>
                        <div className="mt-6 space-y-1">
                          <h4 className="font-editorial text-lg text-elu uppercase tracking-tight group-hover:text-yellow-700 transition-colors">{p.name}</h4>
                          <div className="flex gap-3 items-center">
                             <span className="text-elu/30 text-[11px] line-through">₦{(p.price * 1.15).toLocaleString()}</span>
                             <span className="text-[#C5A059] text-xs font-bold bg-[#F3E5AB]/30 px-2">₦{p.price.toLocaleString()}</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </section>

    </main>
  );
}