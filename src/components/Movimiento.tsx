"use client";

import { useEffect } from "react";

/** Un solo observador para las entradas al hacer scroll y los contadores. */
export function Movimiento() {
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const contar = (el: HTMLElement) => {
      const fin = Number(el.dataset.contar), t0 = performance.now();
      const paso = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = Math.round(fin * (1 - (1 - p) ** 3)).toLocaleString("es-AR");
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    const ver = new IntersectionObserver((xs) => {
      for (const x of xs) {
        if (!x.isIntersecting) continue;
        const el = x.target as HTMLElement;
        ver.unobserve(el);
        el.setAttribute("data-visto", "");
        if (el.dataset.contar && !quieto) contar(el);
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("[data-reveal],[data-contar]").forEach((el) => ver.observe(el));
    return () => ver.disconnect();
  }, []);
  return null;
}
