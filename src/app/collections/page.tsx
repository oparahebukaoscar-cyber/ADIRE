"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Eye, X, ArrowRight, Star, Tag } from "lucide-react";
import { products, categoryLabels } from "@/data/products"; // Assuming data is in this path
import { useCart } from "@/context/CartProvider";

// Small helper button to add a product to the cart (used in overlay)
const AddToBagButton = ({ product }: { product: any }) => {
  const { addToCart } = useCart();
  return (
    <button
      onClick={(e) => { e.stopPropagation(); addToCart(product, 1); }}
      className="min-h-[44px] min-w-[44px] p-3 sm:p-4 bg-white text-elu rounded-full hover:bg-elu hover:text-white transition-all transform translate-y-6 group-hover:translate-y-0 duration-500 delay-75 shadow-xl"
    >
      <ShoppingBag size={18} strokeWidth={2} />
    </button>
  );
};

// Types for the product (Adjusted to include price slashes)
interface Product {
  id: number;
  category: string;
  name: string;
  price: number;
  oldPrice?: number; // Optional original price for the slash
  image: string;
}

const ProductCard = ({ product, index, onQuickView }: { product: any, index: number, onQuickView: (p: any) => void }) => {
  // Sophisticated cultural color rotation
  const boxStyles = [
    { bg: "bg-[#002366]/5", border: "border-[#002366]/20", accent: "text-[#002366]" }, // Royal Blue
    { bg: "bg-[#013220]/5", border: "border-[#013220]/20", accent: "text-[#013220]" }, // Forest Green
    { bg: "bg-[#5D4037]/5", border: "border-[#5D4037]/20", accent: "text-[#5D4037]" }, // Earth Brown
    { bg: "bg-white", border: "border-elu/10", accent: "text-elu" },                  // Royal Ivory
  ];

  const style = boxStyles[index % 4];
  
  // Logic for price slash (if oldPrice isn't in data, we simulate a 15% increase for the 'original' look)
  const originalPrice = product.oldPrice || Math.round(product.price * 1.15);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 4) * 0.1 }}
      className="group flex flex-col items-center"
    >
      {/* Luxury Dynamic Box Frame */}
      <div className={`relative aspect-[2/3] w-full overflow-hidden ${style.bg} border-[1px] ${style.border} shadow-sm transition-all duration-700 group-hover:shadow-2xl group-hover:border-[#C5A059]/40`}>
        
        {/* Discount Tag */}
        <div className="absolute top-4 left-4 z-10 bg-[#C5A059] text-white text-[9px] font-bold px-2 py-1 flex items-center gap-1 shadow-lg">
          <Tag size={10} />
          <span>LIMITED PIECE</span>
        </div>

        <div className="relative w-full h-full flex items-center justify-center p-4 md:p-6 lg:p-10">
          {/* Main Image Placement - Centered and Complete */}
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full h-auto object-contain transition-transform duration-700 ease-out group-hover:scale-110"
          />

          {/* Quick Action Overlay */}
           <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 z-20">
             <button 
              onClick={() => onQuickView(product)} 
              className="min-h-[44px] min-w-[44px] p-3 sm:p-4 bg-white text-elu rounded-full hover:bg-elu hover:text-white transition-all transform translate-y-6 group-hover:translate-y-0 duration-500 shadow-xl"
             >
               <Eye size={18} strokeWidth={2} />
             </button>
             <AddToBagButton product={product} />
           </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-6 text-center space-y-1 w-full px-2">
        <p className="text-[8px] tracking-[0.5em] uppercase text-[#C5A059] font-black">{product.category}</p>
        <h3 className="font-editorial text-lg text-elu tracking-tight group-hover:text-[#C5A059] transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        {/* Price Slashes */}
        <div className="flex items-center justify-center gap-3">
          <span className="font-sans text-[11px] text-elu/40 line-through decoration-[#C5A059]/40">
            ₦{originalPrice.toLocaleString()}
          </span>
          <span className="font-sans text-xs text-elu font-bold bg-[#F3E5AB]/30 px-2 py-0.5 rounded-sm">
            ₦{product.price.toLocaleString()}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default function Collections() {
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FCFAF2] via-[#FDFCF7] to-[#F3E5AB]/10 selection:bg-[#C5A059] selection:text-white">
      
      {/* Editorial Header */}
        <header className="pt-40 pb-24 px-4 text-center w-full max-w-5xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="flex items-center justify-center gap-4 mb-2"
        >
          <div className="h-px w-8 bg-[#C5A059]" />
          <span className="text-[10px] tracking-[0.8em] uppercase text-elu/60">The Archive 2026</span>
          <div className="h-px w-8 bg-[#C5A059]" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="font-editorial text-5xl md:text-7xl text-elu uppercase tracking-tighter leading-none"
        >
          Curated <span className="italic font-light text-yellow-700">Collections</span>
        </motion.h1>
      </header>

      {/* Strictly Ordered Sections */}
      <main className="w-full max-w-full px-4 md:px-12 lg:px-24 mx-auto space-y-40 pb-60 overflow-x-hidden">
        
        {categoryLabels.map((catName, sectionIndex) => (
          <section key={catName} className="relative space-y-16">
            {/* Minimalist Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-elu/5 pb-8">
              <div className="space-y-2">
                <span className="text-[#C5A059] text-[10px] font-bold tracking-widest uppercase">Chapter 0{sectionIndex + 1}</span>
                <h2 className="font-editorial text-3xl md:text-5xl text-elu uppercase tracking-tight">
                  {catName === "Bridal" ? "Bridal Outfits Cultural" : 
                   catName === "Groom" ? "Grooms Side" : 
                   catName === "Adire Female" ? "Female Classic Adire" : 
                   catName === "Adire Male" ? "Mens Classic Adire" : "Cultural Beads"}
                </h2>
              </div>
              <p className="text-elu/40 text-[10px] tracking-widest uppercase max-w-[200px]">
                Authentically crafted heritage wear for the modern royalty.
              </p>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-10 gap-y-12 sm:gap-y-24">
              {products
                .filter(p => p.category === catName)
                .map((product, pIndex) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    index={pIndex} 
                    onQuickView={setSelectedProduct} 
                  />
                ))}
            </div>
          </section>
        ))}

      </main>

      {/* REFINED QUICK VIEW MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-elu/90 backdrop-blur-sm z-[100]" 
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="fixed inset-0 md:inset-16 bg-white z-[101] overflow-hidden flex flex-col md:flex-row shadow-2xl rounded-none md:rounded-sm"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-6 right-6 z-20 text-elu/40 hover:text-elu transition-colors p-2 bg-gray-50 rounded-full"
              >
                <X size={24} />
              </button>

              <div className="w-full md:w-3/5 h-[40vh] md:h-full bg-[#FDFCF7] p-6 md:p-10 flex items-center justify-center relative">
                <div className="absolute inset-10 border border-elu/5 pointer-events-none" />
                <img src={selectedProduct.image} className="max-w-full h-auto object-contain" alt={selectedProduct.name} />
              </div>

                <div className="w-full md:w-2/5 p-8 md:p-16 flex flex-col justify-center space-y-10 bg-white">
                <div className="space-y-4">
                  <span className="text-[10px] tracking-[0.4em] text-[#C5A059] uppercase font-black">{selectedProduct.category}</span>
                  <h2 className="font-editorial text-4xl lg:text-5xl text-elu uppercase leading-none">{selectedProduct.name}</h2>
                  
                  <div className="flex items-center gap-4 pt-2">
                    <span className="text-2xl font-sans font-light text-elu">₦{selectedProduct.price.toLocaleString()}</span>
                    <span className="text-sm text-elu/30 line-through">₦{Math.round(selectedProduct.price * 1.15).toLocaleString()}</span>
                  </div>
                </div>

                <p className="text-sm text-elu/60 leading-relaxed font-sans border-l-2 border-[#C5A059] pl-6">
                  Experience the fusion of Indigo tradition and modern silhouette. Hand-carved patterns, organic dyes, and cultural precision in every stitch.
                </p>

                <div className="space-y-4 pt-4">
                  <button onClick={() => { addToCart(selectedProduct, 1); setSelectedProduct(null); }} className="w-full min-h-[44px] py-4 sm:py-5 bg-elu text-white text-[11px] tracking-[0.4em] uppercase font-bold hover:bg-[#C5A059] transition-all flex items-center justify-center gap-3">
                    <ShoppingBag size={16} />
                    Add To Shopping Bag
                  </button>
                  <button className="w-full flex items-center justify-between px-10 py-5 border border-elu/10 text-elu text-[11px] tracking-[0.4em] uppercase font-bold group hover:border-elu transition-all">
                    Bespoke Customization
                    <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}