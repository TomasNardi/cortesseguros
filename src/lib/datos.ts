export type Producto = {
  id: string;
  nombre: string;
  /** Completa la frase "Asegurá tu ___". */
  tu: string;
  bajada: string;
  foto: string;
  alt: string;
  foco?: string;
};

export const personas: Producto[] = [
  { id: "auto", nombre: "Auto", tu: "auto", bajada: "De responsabilidad civil a todo riesgo.", foto: "/fotos/auto.jpg", alt: "Auto en una ruta de la Patagonia", foco: "50% 62%" },
  { id: "hogar", nombre: "Hogar", tu: "casa", bajada: "Incendio, robo y daños por agua.", foto: "/fotos/hogar.jpg", alt: "Living luminoso con plantas y un mate sobre la mesa", foco: "70% 60%" },
  { id: "moto", nombre: "Moto", tu: "moto", bajada: "Para circular en regla y tranquilo.", foto: "/fotos/moto.jpg", alt: "Moto estacionada en una calle empedrada", foco: "50% 60%" },
  { id: "accidentes", nombre: "Accidentes personales", tu: "trabajo", bajada: "Si trabajás por tu cuenta.", foto: "/fotos/accidentes.jpg", alt: "Guantes y cinturón de herramientas en un taller", foco: "40% 75%" },
  { id: "caucion", nombre: "Caución para alquilar", tu: "alquiler", bajada: "Una alternativa a la garantía.", foto: "/fotos/caucion.jpg", alt: "Llaves sobre una mesa y cajas de mudanza", foco: "60% 70%" },
];

export const empresas: Producto[] = [
  { id: "comercio", nombre: "Comercio", tu: "comercio", bajada: "El local, la mercadería y tus clientes.", foto: "/fotos/comercio.jpg", alt: "Panadería de barrio con vidriera iluminada", foco: "40% 50%" },
  { id: "art", nombre: "ART", tu: "equipo", bajada: "Cobertura para quienes trabajan con vos.", foto: "/fotos/art.jpg", alt: "Casco y chaleco de seguridad en una obra", foco: "50% 45%" },
  { id: "flota", nombre: "Flota", tu: "flota", bajada: "Todos los vehículos, un solo contacto.", foto: "/fotos/flota.jpg", alt: "Camionetas blancas estacionadas al amanecer", foco: "50% 65%" },
  { id: "agro", nombre: "Agro", tu: "campo", bajada: "Cosecha, maquinaria e instalaciones.", foto: "/fotos/agro.jpg", alt: "Cosechadora trabajando al atardecer", foco: "50% 65%" },
];

export const productos = [...personas, ...empresas];

export const siniestros = [
  {
    id: "choque",
    nombre: "Choqué",
    pasos: [
      ["Fijate que todos estén bien", "Si hay heridos, llamá al 911 antes que nada."],
      ["Sacá fotos", "De los daños, las patentes y el lugar. Todo lo que puedas."],
      ["Intercambiá los datos", "Nombre, DNI, licencia, patente y compañía de seguro."],
      ["Avisanos", "Tenés 3 días para hacer la denuncia. La preparamos con vos."],
    ],
  },
  {
    id: "robo",
    nombre: "Me robaron",
    pasos: [
      ["Ponete a salvo", "Si estás en peligro, llamá al 911."],
      ["Hacé la denuncia policial", "Pedí una copia: la compañía la va a necesitar."],
      ["Anotá qué falta", "Una lista con fotos, facturas o números de serie si los tenés."],
      ["Avisanos", "Tenés 3 días para hacer la denuncia. La preparamos con vos."],
    ],
  },
  {
    id: "hogar",
    nombre: "Se dañó mi casa",
    pasos: [
      ["Cortá la causa", "Cerrá la llave de agua, gas o luz si podés hacerlo sin riesgo."],
      ["Sacá fotos antes de ordenar", "Muestran cómo quedó todo en el momento."],
      ["Guardá lo que se dañó", "El perito puede pedir verlo. No lo tires todavía."],
      ["Avisanos", "Tenés 3 días para hacer la denuncia. La preparamos con vos."],
    ],
  },
] as const;

export const guias = [
  { titulo: "Terceros completo o todo riesgo: cómo elegir", bajada: "Qué cubre cada uno y en qué casos conviene pagar más.", foto: "/fotos/auto.jpg", foco: "20% 80%", producto: "auto" },
  { titulo: "Cuánto asegurar tu casa para no quedarte corto", bajada: "Cómo calcular el valor de lo que tenés, ambiente por ambiente.", foto: "/fotos/casa.jpg", foco: "56% 50%", producto: "hogar" },
  { titulo: "Alquilar sin garante: cómo funciona la caución", bajada: "Quién la contrata, qué cubre y qué papeles piden.", foto: "/fotos/caucion.jpg", foco: "30% 50%", producto: "caucion" },
];
