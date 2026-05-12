import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-elu text-white py-24 px-4 md:px-12 lg:px-24 border-t border-white/5">
      <div className="w-full max-w-[1400px] mx-auto text-center md:text-left">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 pb-20 border-b border-white/10 items-center">
          <div className="col-span-12 md:col-span-6 space-y-8 text-center md:text-left">
            <h2 className="font-editorial text-6xl md:text-8xl tracking-tighter">THE <br /><span className="italic font-light">ELU ARCHIVE</span></h2>
            <div className="flex gap-4">
              <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent border-b border-white/30 py-4 w-full max-w-sm text-xs tracking-widest focus:outline-none focus:border-yellow-400 transition-all" />
              <button className="px-8 bg-white text-elu text-[10px] font-bold tracking-widest uppercase hover:bg-yellow-400 transition-colors">Join</button>
            </div>
          </div>

            <div className="col-span-6 md:col-span-3 space-y-6 text-center md:text-left">
            <h5 className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-bold">Sitemap</h5>
            <ul className="space-y-4 text-[11px] tracking-[0.2em] uppercase font-medium">
              <li><Link href="/collections" className="hover:text-yellow-400 transition-colors">The Warehouse</Link></li>
              <li><Link href="/collections" className="hover:text-yellow-400 transition-colors">Artisanal Process</Link></li>
              <li><Link href="/collections" className="hover:text-yellow-400 transition-colors">Global Shipping</Link></li>
            </ul>
          </div>

            <div className="col-span-6 md:col-span-3 space-y-6 text-center md:text-left">
            <h5 className="text-[10px] tracking-[0.4em] uppercase text-white/40 font-bold">Digital Social</h5>
            <div className="flex gap-6">
              <Instagram size={20} className="hover:text-yellow-400 cursor-pointer transition-colors" />
              <Twitter size={20} className="hover:text-yellow-400 cursor-pointer transition-colors" />
              <Facebook size={20} className="hover:text-yellow-400 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] tracking-widest uppercase text-white/30 font-bold">© 2026 ADIRE HERITAGE LAB NIGERIA. ALL RIGHTS RESERVED.</p>
          <p className="text-[9px] tracking-widest uppercase text-white/30 italic font-medium">Elevating Ancestral Thread</p>
        </div>
      </div>
    </footer>
  );
}
