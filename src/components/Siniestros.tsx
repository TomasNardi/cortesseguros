import { siniestros } from "@/lib/datos";
import { Tabs } from "./Tabs";

export function Siniestros() {
  return (
    <section id="siniestros" className="py-14 lg:py-20">
      <div className="contenedor">
        <div className="grid gap-7 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div data-reveal>
            <h2 className="titulo">¿Pasó algo? Empezá por acá</h2>
            <p className="bajada mt-4 max-w-[22em]">Qué hacer en los primeros minutos, en orden.</p>
            <a href="#cotizar" className="boton boton-linea mt-6 max-lg:hidden">Hablar con un asesor</a>
          </div>
          <div data-reveal className="min-w-0 rounded-panel bg-white p-5 pt-3 shadow-[0_10px_30px_-16px_rgb(35_46_116/.3)] lg:p-9 lg:pt-5">
            <Tabs etiqueta="Qué pasó" tabs={siniestros.map((s) => ({
              nombre: s.nombre,
              panel: (
                <ol className="pasos">
                  {s.pasos.map(([t, d], i) => (
                    <li key={t} style={{ "--i": i } as React.CSSProperties}>
                      <span className="pasos-n">{i + 1}</span>
                      <div>
                        <h3 className="font-titulo text-xl font-semibold leading-tight lg:text-[22px]">{t}</h3>
                        <p className="mt-1 leading-normal text-muted">{d}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              ),
            }))} />
            <a href="#cotizar" className="boton boton-linea mt-8 w-full lg:hidden">Hablar con un asesor</a>
          </div>
        </div>
      </div>
    </section>
  );
}
