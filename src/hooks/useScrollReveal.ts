"use client";
import { useInView } from "framer-motion";
import { useRef } from "react";

export const useScrollReveal = (amount: number = 0.3) => {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref as any, { once: true, amount });

  return { ref, isInView };
};
