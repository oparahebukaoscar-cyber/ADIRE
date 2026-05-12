"use client";

export default function VideoBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover scale-105"
      >
        <source 
          src="https://res.cloudinary.com/daekf2xyt/video/upload/v1778509567/WhatsApp_Video_2026-05-11_at_3.23.57_PM_vpnxy6.mp4" 
          type="video/mp4" 
        />
      </video>
      {/* Dark Gradient Overlay for Typography Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/20" />
      <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
    </div>
  );
}
