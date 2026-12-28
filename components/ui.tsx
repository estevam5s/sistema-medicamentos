"use client";
import { useEffect, useRef, type ReactNode, type ElementType } from "react";
export function Ap({ children, className = "", as: T = "div", id }: { children: ReactNode; className?: string; as?: ElementType; id?: string }) {
  const r = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = r.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("vis"); o.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    o.observe(el); return () => o.disconnect();
  }, []);
  return <T ref={r} id={id} className={`ap ${className}`}>{children}</T>;
}
