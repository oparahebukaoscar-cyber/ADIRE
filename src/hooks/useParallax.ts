"use client";
import { useState, useEffect } from "react";

export const useParallax = (multiplier: number = 0.05) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) * multiplier;
      const y = (e.clientY - window.innerHeight / 2) * multiplier;
      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [multiplier]);

  return offset;
};
