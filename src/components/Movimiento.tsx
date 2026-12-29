"use client";

import { useEffect } from "react";

/** Un solo observador para las entradas al hacer scroll. */
export function Movimiento() {
  useEffect(() => {
    const ver = new IntersectionObserver((xs) => {
      for (const x of xs) {
        if (!x.isIntersecting) continue;
        ver.unobserve(x.target);
        x.target.setAttribute("data-visto", "");
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => ver.observe(el));
    return () => ver.disconnect();
  }, []);
  return null;
}
