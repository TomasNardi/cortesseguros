# Organización Cortes: home

Demo de la home en Next.js, mobile first. `npm install` y `npm run dev` (http://localhost:3100).

- Textos, productos y guías: `src/lib/datos.ts`
- Colores y animaciones (incluido el armado al cargar): `src/app/globals.css`
- Logo vectorizado: `src/lib/logo.ts`
- Fotos: `public/fotos`, generadas con IA. Se pueden reemplazar por fotos reales con el mismo nombre.

## Antes de publicar

- Activar los links: hoy no llevan a ningún lado porque es una muestra (`MUESTRA` en `src/app/layout.tsx`).
- Conectar el formulario: hoy valida y muestra la confirmación, pero no envía nada (`src/components/Cotizador.tsx`).
- Agregar política de privacidad y consentimiento en el formulario.
- Completar la matrícula SSN en el footer y los datos de contacto.
- Confirmar con el cliente los seguros que ofrece y los textos.
- Sacar el `noindex` de `src/app/layout.tsx`.

## Deploy en Vercel

Se importa el repo y se deja todo por defecto: framework Next.js, raíz `./`, sin variables de entorno. Cada push a `main` publica.
