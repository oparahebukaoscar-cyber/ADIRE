"use client";
import React from "react";

type MarqueeProps = {
  text?: string;
  repeat?: number;
};

export default function Marquee({ text = "ROYALTY • CULTURE • HERITAGE • ADIRE • ASA", repeat = 8 }: MarqueeProps) {
  const content = Array.from({ length: repeat }).map(() => text).join(" \u00A0 \u00A0 ");
  return (
    <div className="w-full py-3">
      <div className="marquee">
        <div className="marquee-inner font-sans tracking-widest uppercase text-wura/80 text-sm">
          {content}
        </div>
      </div>
    </div>
  );
}
