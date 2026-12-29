"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// x, y: punto de la foto (0 a 1) al que mira la cámara. z: acercamiento.
const paradas = [
  { x: 0.55, y: 0.5, z: 1, nombre: "Casa", titulo: "Todo esto se puede cuidar", texto: "Recorré la casa y mirá qué puede cubrir un seguro en cada lugar.", producto: "hogar", cta: "Cotizar hogar" },
  { x: 0.346, y: 0.5, z: 2.5, nombre: "Robo", titulo: "Lo que tenés adentro", texto: "Muebles, electrodomésticos, ropa y equipos, si entran a robar.", producto: "hogar", cta: "Cotizar hogar" },
  { x: 0.6, y: 0.345, z: 2, nombre: "Tormenta", titulo: "El techo y los vidrios", texto: "Daños por viento, granizo o la rotura de una ventana.", producto: "hogar", cta: "Cotizar hogar" },
  { x: 0.614, y: 0.54, z: 2.6, nombre: "Terceros", titulo: "Lo que le pase a otros", texto: "Una visita que se lastima o una pérdida de agua que llega al vecino.", producto: "hogar", cta: "Cotizar hogar" },
  { x: 0.796, y: 0.615, z: 2.3, nombre: "Auto", titulo: "El auto en la entrada", texto: "Choque, robo o granizo. Vos elegís hasta dónde querés cubrirlo.", producto: "auto", cta: "Cotizar auto" },
];
const N = paradas.length;
const suave = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

export function Recorrido() {
  const seccion = useRef<HTMLElement>(null);
  const marco = useRef<HTMLDivElement>(null);
  const foto = useRef<HTMLDivElement>(null);
  const punto = useRef<HTMLSpanElement>(null);
  const [activa, setActiva] = useState(0);

  useEffect(() => {
    const s = seccion.current!, m = marco.current!, f = foto.current!, pt = punto.current!;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cuadro = 0, pos = -1, W = 0, H = 0, w = 0;

    const medir = () => {
      W = m.clientWidth; H = m.clientHeight;
      w = Math.max(W, H * 1.5); // la foto es 3:2 y siempre llena el marco
      f.style.width = `${w}px`;
      f.style.height = `${w / 1.5}px`;
    };
    const destino = () => {
      const c = s.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -c.top / (c.height - window.innerHeight)));
      return p * (N - 1);
    };
    const pintar = () => {
      cuadro = 0;
      const meta = quieto ? Math.round(destino()) : destino();
      pos = pos < 0 || quieto ? meta : pos + (meta - pos) * 0.14;
      if (Math.abs(meta - pos) < 0.0008) pos = meta;
      const i = Math.min(N - 2, Math.floor(pos));
      // Se queda un rato en cada parada y viaja en el medio.
      const t = suave(Math.min(1, Math.max(0, (pos - i - 0.2) / 0.6)));
      const a = paradas[i], b = paradas[i + 1], mez = (p: number, q: number) => p + (q - p) * t;
      const z = a.z * (b.z / a.z) ** t * (1 - 0.1 * Math.sin(Math.PI * t));
      const esc = Math.max(1, z), x = mez(a.x, b.x) * w * esc, y = (mez(a.y, b.y) * w * esc) / 1.5;
      const tx = Math.min(0, Math.max(W - w * esc, W / 2 - x)), ty = Math.min(0, Math.max(H - (w * esc) / 1.5, H / 2 - y));
      f.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${esc})`;
      pt.style.transform = `translate3d(${tx + x}px,${ty + y}px,0)`;
      pt.style.opacity = String(pos < 0.75 ? 0 : 1 - Math.sin(Math.PI * t));
      setActiva(Math.round(pos));
      if (pos !== meta) pedir();
    };
    const pedir = () => { cuadro ||= requestAnimationFrame(pintar); };
    const ro = new ResizeObserver(() => { medir(); pedir(); });
    medir();
    pintar();
    ro.observe(m);
    window.addEventListener("scroll", pedir, { passive: true });
    return () => { cancelAnimationFrame(cuadro); ro.disconnect(); window.removeEventListener("scroll", pedir); };
  }, []);

  return (
    <section ref={seccion} id="recorrido" className="recorrido bg-white" aria-label="Qué puede cubrir un seguro en tu casa">
      <div className="recorrido-fijo">
        <div className="contenedor recorrido-grilla">
          <div ref={marco} className="recorrido-marco">
            <div ref={foto} className="recorrido-foto">
              <Image src="/fotos/casa.jpg" alt="Casa de ladrillo de noche, con luces prendidas, un jacarandá y un auto en la entrada" fill sizes="(max-width: 1023px) 1200px, 2000px" className="object-cover" />
            </div>
            <div className="lluvia" data-activa={activa === 2} aria-hidden="true" />
            <span ref={punto} className="recorrido-punto" aria-hidden="true" />
          </div>

          <div className="recorrido-textos">
            <div className="grid">
              {paradas.map((p, i) => {
                const T = i ? "h3" : "h2";
                return (
                  <div key={p.nombre} className="recorrido-texto" data-activa={i === activa} data-paso={i < activa}>
                    <T className="titulo">{p.titulo}</T>
                    <p className="bajada mt-3">{p.texto}</p>
                    <a href="#cotizar" data-producto={p.producto} inert={i !== activa} className="boton boton-lleno mt-5">{p.cta}</a>
                  </div>
                );
              })}
            </div>
            <ol className="recorrido-paradas">
              {paradas.map((p, i) => <li key={p.nombre} aria-current={i === activa ? "step" : undefined}>{p.nombre}</li>)}
            </ol>
            <p className="mt-3 text-sm text-muted lg:mt-5">La cobertura depende de cada póliza.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
