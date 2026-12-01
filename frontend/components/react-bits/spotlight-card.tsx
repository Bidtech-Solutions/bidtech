"use client";

import { useRef, type CSSProperties, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  style?: CSSProperties;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(69, 160, 46, 0.16)",
  style,
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Perbarui koordinat spotlight langsung lewat CSS variable agar tidak memicu re-render React saat hover.
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || !glowRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    glowRef.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    glowRef.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const setGlowOpacity = (value: string) => {
    if (glowRef.current) glowRef.current.style.opacity = value;
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setGlowOpacity("1")}
      onMouseLeave={() => setGlowOpacity("0")}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 ease-out"
        style={{
          background: `radial-gradient(480px circle at var(--spot-x, 0px) var(--spot-y, 0px), ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 flex flex-col justify-between h-full w-full">
        {children}
      </div>
    </div>
  );
}
