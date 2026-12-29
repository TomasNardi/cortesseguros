import { siniestros } from "@/lib/datos";
import { Emblema } from "./Logo";
import { Tabs } from "./Tabs";

export function Siniestros() {
  return (
    <section id="siniestros" className="bg-surface-2 py-3 lg:py-6">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-panel bg-primary-dark px-5 py-14 text-white max-sm:mx-3 lg:px-20 lg:py-24">
        <Emblema className="pointer-events-none absolute -left-64 -top-24 w-[900px] text-white/[.045]" />
        <div className="relative grid gap-9 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div data-reveal>
            <h2 className="titulo">¿Pasó algo? Empezá por acá</h2>
            <p className="bajada mt-4 max-w-[24em] !text-white/85">Qué hacer en los primeros minutos, en orden y sin vueltas.</p>
            <a href="#cotizar" className="boton boton-linea-clara mt-8 max-lg:hidden">Hablar con un asesor</a>
          </div>
          <div data-reveal>
            <Tabs oscuro etiqueta="Qué pasó" tabs={siniestros.map((s) => ({
              nombre: s.nombre,
              panel: (
                <ol className="pasos">
                  {s.pasos.map(([t, d], i) => (
                    <li key={t} style={{ "--i": i } as React.CSSProperties}>
                      <span className="pasos-n">{i + 1}</span>
                      <div>
                        <h3 className="font-titulo text-[22px] font-semibold leading-tight lg:text-2xl">{t}</h3>
                        <p className="mt-1.5 leading-normal text-white/85">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ),
            }))} />
            <a href="#cotizar" className="boton boton-linea-clara mt-8 w-full lg:hidden">Hablar con un asesor</a>
          </div>
        </div>
      </div>
    </section>
  );
}
