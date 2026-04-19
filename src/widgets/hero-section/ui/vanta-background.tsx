"use client";

import { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import GLOBE from "vanta/dist/vanta.globe.min";

interface VantaEffect {
  destroy: () => void;
}

export function VantaBackground() {
  const [vantaEffect, setVantaEffect] = useState<VantaEffect | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vantaEffect && containerRef.current) {
      setVantaEffect(
        GLOBE({
          el: containerRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x00a26c,
          color2: 0x364f9e,
          backgroundColor: 0x0a0a0a,
          size: 0.7,
        }),
      );
    }
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 -z-10"
    />
  );
}
