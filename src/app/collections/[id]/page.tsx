"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, Eye, Filter, ChevronDown } from "lucide-react";
import { products, categories } from "@/data/products";
import type { Product } from "@/data/products";
import Link from "next/link";

const ProductCard = ({ product }: { product: Product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      layout
      className="group relative flex flex-col bg-white border border-black/5 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-[#F9F9F9]">
        {product.tag && (
          <span className="absolute top-3 left-3 z-20 bg-elu text-[#F3E5AB] text-[8px] tracking-widest uppercase px-2 py-1 font-bold">
            {product.tag}
          </span>
        )}
        <div className="w-full h-full flex items-center justify-center p-3">
          <motion.img
            src={product.image}
            alt={product.name}
            animate={{ scale: isHovered ? 1.03 : 1 }}
            transition={{ duration: 0.6 }}
            className="max-w-full h-auto object-contain"
          />
        </div>

        {/* Interactive Overlay Icons */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/10 flex items-center justify-center gap-3 z-10"
            >
              <Link href="/cart" className="p-3 bg-white hover:bg-elu hover:text-white transition-colors rounded-full shadow-xl flex items-center justify-center">
                <ShoppingBag size={18} strokeWidth={1.5} />
              </Link>
              <button className="p-3 bg-white hover:bg-elu hover:text-white transition-colors rounded-full shadow-xl">
                <Heart size={18} strokeWidth={1.5} />
              </button>
              <button className="p-3 bg-white hover:bg-elu hover:text-white transition-colors rounded-full shadow-xl">
                <Eye size={18} strokeWidth={1.5} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Text Content */}
      <div className="p-4 space-y-2">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[10px] text-[#C5A059] uppercase tracking-widest font-bold">
              {product.category}
            </p>
            <h4 className="font-editorial text-lg text-elu truncate max-w-[150px]">
              {product.name}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <span className="font-sans text-sm font-bold text-elu">
            ₦{product.price.toLocaleString()}
          </span>
          {product.originalPrice ? (
            <>
              <span className="font-sans text-xs text-elu/40 line-through">
                ₦{product.originalPrice.toLocaleString()}
              </span>
              <span className="text-[9px] text-green-600 font-bold uppercase tracking-tighter">
                -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
              </span>
            </>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
};

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FCFAF2] pt-24 pb-20">
      {/* Header */}
      <header className="px-4 md:px-12 lg:px-24 mb-12 space-y-4">
        <span className="text-[10px] tracking-[0.5em] uppercase text-elu/60">The Warehouse</span>
        <h1 className="font-editorial text-6xl md:text-8xl text-elu tracking-tighter uppercase">
          Collections <span className="italic font-light">2026</span>
        </h1>
      </header>

      {/* Filter Bar */}
      <div className="sticky top-0 z-40 bg-[#FCFAF2]/80 backdrop-blur-md border-y border-elu/5 px-4 md:px-12 lg:px-24 py-6 mb-12">
        <div className="w-full max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-8 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] tracking-[0.3em] uppercase transition-all relative ${
                  activeCategory === cat ? "text-elu font-bold" : "text-elu/40 hover:text-elu"
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div layoutId="underline" className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#C5A059]" />
                )}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 text-elu/60">
             <Filter size={14} />
             <span className="text-[10px] uppercase tracking-widest">Filter By</span>
             <ChevronDown size={14} />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <section className="w-full max-w-[1400px] mx-auto px-4 md:px-12 lg:px-24">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-12"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </section>
    </div>
  );
}