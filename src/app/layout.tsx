import type { Metadata } from "next";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";
import { CartProvider } from "@/context/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADIRE | Luxury Yoruba Attire",
  description: "Bespoke and high-fashion Adire wear.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden w-full max-w-full">
      <body className="antialiased magazine-texture w-full max-w-full overflow-x-hidden">
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
