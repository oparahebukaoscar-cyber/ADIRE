"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartProvider";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { cart } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 px-8 py-6 ${isScrolled ? "bg-white/90 backdrop-blur-md py-4 border-b border-gold/10 shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:justify-between gap-4">
        <div className={`font-editorial text-2xl tracking-tighter uppercase transition-colors duration-500 ${isScrolled ? "text-elu" : "text-white"}`}>
          Adire<span className="text-[#F3E5AB]">.</span>
        </div>

        <div className={`hidden md:flex space-x-12 font-sans text-[10px] tracking-widest uppercase transition-colors duration-500 ${isScrolled ? "text-elu" : "text-white"}`}>
          <Link href="/" className="hover:text-[#F3E5AB]">Home</Link>
          <Link href="/collections" className="hover:text-[#F3E5AB]">Collections</Link>
          <Link href="/bespoke" className="hover:text-[#F3E5AB]">Atelier</Link>
        </div>

        <Link href="/cart" className={`inline-flex items-center justify-center py-2 px-3 sm:py-3 sm:px-4 min-h-[44px] font-sans text-[10px] tracking-widest uppercase border-b transition-colors duration-500 ${isScrolled ? "text-elu border-elu" : "text-white border-white"}`}>
          Bag ({totalItems})
        </Link>
      </div>
    </nav>
  );
}