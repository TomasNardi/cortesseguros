// Cuando el cliente pase cifras reales (años, asegurados, compañías), esta franja es el lugar.
const pasos = [
  ["Nos contás", "Qué querés asegurar y qué te preocupa. Con eso alcanza para empezar."],
  ["Buscamos la cobertura", "Te mostramos las opciones y qué incluye cada una, en palabras simples."],
  ["Te acompañamos", "Si cambia algo o tenés un siniestro, hablás con el mismo asesor."],
];

export function ComoTrabajamos() {
  return (
    <section id="como-trabajamos" className="franja relative overflow-hidden bg-primary-dark text-white">
      <div className="contenedor relative py-14 lg:py-20 lg:pl-52">
        <h2 className="titulo" data-reveal>Cómo trabajamos</h2>
        <ol className="mt-8 grid gap-7 lg:mt-10 lg:grid-cols-3 lg:gap-12">
          {pasos.map(([t, d], i) => (
            <li key={t} data-reveal style={{ "--i": i } as React.CSSProperties} className="border-t border-white/30 pt-5">
              <h3 className="font-titulo text-2xl font-semibold leading-tight">{i + 1}. {t}</h3>
              <p className="mt-2 leading-normal text-white/85">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
