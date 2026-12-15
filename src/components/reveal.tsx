"use client";

import { useEffect, useRef } from "react";

// Animasi muncul saat elemen masuk layar (fade + naik), menghormati prefers-reduced-motion
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: {
  children: React.ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) { el.dataset.shown = ""; return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.dataset.shown = ""; io.disconnect(); }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} data-reveal="" style={{ transitionDelay: `${delay}ms` }} className={className}>
      {children}
    </Tag>
  );
}
