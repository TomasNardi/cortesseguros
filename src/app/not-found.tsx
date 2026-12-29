import { Emblema } from "@/components/Logo";

export default function NoEncontrada() {
  return (
    <main className="grid min-h-svh place-content-center justify-items-center bg-primary-dark px-5 text-center text-white">
      <Emblema className="w-40" />
      <h1 className="titulo mt-8">Esta página no existe</h1>
      <p className="bajada mt-4 !text-white/85">Puede que el link esté mal escrito o que la hayamos movido.</p>
      <a href="/" className="boton boton-claro mt-8">Volver al inicio</a>
    </main>
  );
}
