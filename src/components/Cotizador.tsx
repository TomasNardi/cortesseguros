"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { productos } from "@/lib/datos";
import { VENTANA_UNIDAD } from "@/lib/logo";
import { Icono } from "./Icono";

type Errores = Partial<Record<"nombre" | "telefono" | "email", string>>;

function validar(d: FormData): Errores {
  const v = (k: string) => String(d.get(k) ?? "").trim();
  const e: Errores = {};
  if (v("nombre").length < 2) e.nombre = "Escribí tu nombre.";
  const digitos = v("telefono").replace(/\D/g, "").length;
  if (digitos < 10 || digitos > 13) e.telefono = "Escribilo con código de área. Ej.: 11 5555 5555.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) e.email = "Revisá el email. Ej.: nombre@mail.com.";
  return e;
}

export function Cotizador() {
  const [i, setI] = useState(0);
  const [giros, setGiros] = useState(0); // acumulado, para que la órbita siempre gire por el camino corto
  const [solo, setSolo] = useState(true);
  const [errores, setErrores] = useState<Errores>({});
  const [enviado, setEnviado] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const raiz = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [alto, setAlto] = useState(0); // la confirmación ocupa lo mismo que el formulario: nada salta
  const exito = useRef<HTMLHeadingElement>(null);
  const N = productos.length;
  const p = productos[i];

  const elegir = (n: number) => {
    const d = ((n - i + N + Math.floor(N / 2)) % N) - Math.floor(N / 2);
    setGiros((g) => g + d);
    setI(n);
  };
  const elegirRef = useRef(elegir);
  useEffect(() => { elegirRef.current = elegir; });

  // Cualquier link con data-producto deja elegido ese seguro.
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const id = (e.target as Element).closest<HTMLElement>("[data-producto]")?.dataset.producto;
      const n = productos.findIndex((x) => x.id === id);
      if (n < 0) return;
      setSolo(false);
      setEnviado(null);
      elegirRef.current(n);
    };
    document.addEventListener("click", click);
    const ver = new IntersectionObserver(([x]) => setVisible(x.isIntersecting), { threshold: 0.2 });
    if (raiz.current) ver.observe(raiz.current);
    return () => { document.removeEventListener("click", click); ver.disconnect(); };
  }, []);

  useEffect(() => {
    if (!solo || !visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => elegirRef.current((i + 1) % N), 3000);
    return () => clearTimeout(t);
  }, [i, solo, visible, N]);

  useEffect(() => { if (enviado) exito.current?.focus({ preventScroll: true }); }, [enviado]);

  const enviar = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const datos = new FormData(ev.currentTarget);
    const e = validar(datos);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) return (ev.currentTarget.elements.namedItem(primero) as HTMLInputElement).focus();
    // DEMO: los datos no salen del navegador. Acá se conecta el envío real.
    setAlto(panel.current?.offsetHeight ?? 0);
    setEnviado(String(datos.get("nombre")).trim().split(" ")[0]);
  };

  const campo = (k: keyof Errores, etiqueta: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className={k === "email" ? "sm:col-span-2" : ""}>
      <label htmlFor={k} className="mb-1.5 block text-[15px] font-medium">{etiqueta}</label>
      <input id={k} name={k} className="campo" aria-invalid={!!errores[k]} aria-describedby={errores[k] ? `${k}-error` : undefined} onChange={() => errores[k] && setErrores((x) => ({ ...x, [k]: undefined }))} {...extra} />
      {errores[k] && <p id={`${k}-error`} role="alert" className="mt-1.5 text-[15px] text-error">{errores[k]}</p>}
    </div>
  );

  return (
    <section ref={raiz} id="cotizar" className="overflow-hidden bg-white py-14 lg:py-20">
      <svg width="0" height="0" className="absolute" aria-hidden="true"><clipPath id="ventana" clipPathUnits="objectBoundingBox"><path d={VENTANA_UNIDAD} /></clipPath></svg>
      <div className="contenedor grid gap-12 lg:grid-cols-[440px_1fr] lg:items-center lg:gap-28">

        <div className="orbita" aria-hidden="true" data-reveal>
          <div className="orbita-aro" style={{ transform: `rotate(${(-giros * 360) / N}deg)` }}>
            {productos.map((x, n) => (
              <span key={x.id} className="orbita-nodo" data-activo={n === i} style={{ transform: `rotate(${(n * 360) / N}deg) translateX(var(--radio))` }} />
            ))}
          </div>
          <div className="orbita-centro">
            <p className="font-titulo text-[30px] font-normal leading-none text-primary-dark lg:text-[32px]">Asegurá tu <strong key={p.id} className="palabra font-bold">{p.tu}</strong></p>
            <div className="orbita-foto">
              {productos.map((x, n) => (
                <Image key={x.id} src={x.foto} alt="" fill sizes="(max-width: 1023px) 90vw, 340px" style={{ objectPosition: x.foco }} data-activo={n === i} className="object-cover" />
              ))}
            </div>
          </div>
        </div>

        <div data-reveal ref={panel}>
          {enviado ? (
            <div className="palabra !flex flex-col items-start justify-end lg:justify-center" style={{ minHeight: alto }}>
              <span className="grid size-14 place-items-center rounded-full bg-primary text-white"><Icono n="listo" className="size-7" /></span>
              <h2 ref={exito} tabIndex={-1} className="titulo mt-6 outline-none">Gracias, {enviado}</h2>
              <p className="bajada mt-4 max-w-[28em]">Ya tenemos lo necesario para empezar a buscar el seguro para tu {p.tu}. El próximo paso es una charla corta con tu asesor.</p>
              <p className="mt-6 border-l-2 border-accent pl-4 text-[15px] leading-normal text-muted">Versión de demostración: los datos no se enviaron ni se guardaron.</p>
              <button type="button" className="boton boton-linea mt-8" onClick={() => setEnviado(null)}>Cotizar otro seguro</button>
            </div>
          ) : (
            <>
              <h2 className="titulo">Pedí tu cotización</h2>
              <p className="bajada mt-4">Con tres datos alcanza para empezar.</p>
              <form noValidate onSubmit={enviar} onFocus={() => setSolo(false)} className="mt-8">
                <fieldset>
                  <legend className="mb-3 font-titulo text-xl font-semibold">¿Qué querés asegurar?</legend>
                  <div className="flex flex-wrap gap-2">
                    {productos.map((x, n) => (
                      <label key={x.id} className="pill">
                        <input type="radio" name="producto" value={x.id} checked={n === i} onChange={() => { setSolo(false); elegir(n); }} className="sr-only" />
                        {x.nombre.replace(" para alquilar", "")}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {campo("nombre", "Nombre", { autoComplete: "name" })}
                  {campo("telefono", "Teléfono", { type: "tel", inputMode: "tel", autoComplete: "tel" })}
                  {campo("email", "Email", { type: "email", inputMode: "email", autoComplete: "email" })}
                </div>
                <button type="submit" className="boton boton-lleno mt-7 w-full sm:w-auto">Recibir mi cotización</button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
