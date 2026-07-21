"use client";

import { ReactLenis } from "@studio-freight/react-lenis";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.5, smoothWheel: true }}>
      {/* @ts-ignore - Bypass ReactNode version mismatch in studio-freight */}
      {children}
    </ReactLenis>
  );
}
