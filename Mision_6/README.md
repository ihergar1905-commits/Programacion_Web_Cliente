# 🍳 Culinary Odyssey · Next.js
Misión M6 · Boss Final — Programación Web I, Cliente.

## 🎮 Descripción del proyecto
La **Culinary Odyssey**, la app de recetas que vengo construyendo desde la M2, rehecha con **Next.js 16 (App Router)**. Se pueden explorar recetas de TheMealDB por nombre o por categoría, abrir cada receta en su propia página (con el «Modo despensa» para marcar lo que ya tienes) y guardar tus propias recetas en **«Mi recetario»**, que usa una **API propia** hecha con Route Handlers.

Lo nuevo respecto a la M5: las páginas se preparan **en el servidor** (llegan al navegador con los datos ya puestos), cada receta tiene su **propia URL**, y «Mis recetas» ya no necesita json-server: la API está dentro del mismo proyecto.

**Vercel:** https://mision-6-boss-final.vercel.app/

## 🧰 Tecnología
- **Next.js 16.5** (App Router, Turbopack) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (el sistema de diseño de la M5: tokens en `@theme` y modo oscuro por clase)
- **React Hook Form + Zod + TanStack Query** (formulario de «Mi recetario», de la M4)
- **Vitest + React Testing Library** (tests)
- Datos externos: [TheMealDB](https://www.themealdb.com/api.php)

## ▶️ Cómo ejecutarlo
Desde la carpeta `Mision_6`:
```bash
npm install
npm run dev    # la web en http://localhost:3000
npm test       # los tests
npm run build  # compilación de producción
```
Ya no hace falta un segundo servidor: la API de «Mi recetario» arranca con la propia web.

## 🗺️ Rutas
| Dirección | Archivo | Qué es |
|---|---|---|
| `/` | `app/page.tsx` | Portada con 6 recetas destacadas |
| `/recetas` | `app/recetas/page.tsx` | Lista; lee `?q=` (búsqueda) y `?categoria=` |
| `/recetas/[id]` | `app/recetas/[id]/page.tsx` | **Ruta dinámica**: una receta (ej. `/recetas/53322`) |
| `/mis-recetas` | `app/mis-recetas/page.tsx` | Mi recetario: formulario + lista |
| `/api/mis-recetas` | `app/api/mis-recetas/route.ts` | **API**: GET y POST |
| `/api/mis-recetas/[id]` | `app/api/mis-recetas/[id]/route.ts` | **API**: GET y DELETE de una receta |

**Layouts anidados:** `app/layout.tsx` (barra y pie en toda la web) envuelve a `app/recetas/layout.tsx` (buscador y categorías en toda la zona de recetas), que envuelve a la lista o a cada receta. Al pasar de una receta a otra, los dos marcos se quedan y solo cambia el contenido.

## 🖥️ Servidor y cliente
Todo es **Server Component** por defecto. Solo llevan `"use client"` los componentes que lo necesitan, y cada uno por un motivo concreto:

| Componente | Por qué es de cliente |
|---|---|
| `ThemeToggle` | `onClick`, `document` y `localStorage` (solo existen en el navegador) |
| `PantryChecklist` | `useState` y `onChange` (marcar ingredientes) |
| `RecipeForm` | React Hook Form, validación mientras escribes y envío (`useMutation`) |
| `MyRecipesList` | `useQuery` (pide la lista desde el navegador) y botones de borrar |
| `Proveedores` | `QueryClientProvider` de TanStack Query |
| `app/error.tsx`, `app/recetas/error.tsx` | Next obliga: tienen el botón Reintentar |

La frontera más clara está en `/recetas/[id]`: la página (servidor) pide la receta y le pasa los ingredientes **por props** al Modo despensa (cliente). El buscador **no** es de cliente: es un `<Form>` de Next (formulario GET que lleva a `/recetas?q=...`).

## 📡 Datos, carga y errores
- Los datos de TheMealDB se piden **en el servidor** con `fetch` (en `lib/mealdb.ts`), con `revalidate: 3600` (Next guarda cada respuesta una hora).
- **Cargando:** `app/recetas/loading.tsx` (esqueleto de tarjetas mientras llegan los datos).
- **No existe:** si una receta no existe, la página llama a `notFound()` y sale `app/recetas/[id]/not-found.tsx` con código 404. Las direcciones que no existen van a `app/not-found.tsx`.
- **Error:** si TheMealDB falla, `lib/mealdb.ts` lanza un error que recoge `app/recetas/error.tsx` (o `app/error.tsx` en el resto de la web), con un botón que llama a `retry()`.

## 🔌 Mi API (`/api/mis-recetas`)
| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/api/mis-recetas` | **200** con la lista |
| POST | `/api/mis-recetas` | **201** con la receta creada · **400** si los datos no pasan Zod |
| GET | `/api/mis-recetas/[id]` | **200** con la receta · **404** si no existe |
| DELETE | `/api/mis-recetas/[id]` | **204** sin contenido · **404** si no existe |

- Los datos se validan **dos veces** con el mismo esquema de Zod (`lib/recetaSchema.ts`): en el formulario, para avisar al usuario, y en el POST, porque el servidor no se fía de lo que llega.
- **Almacenamiento:** en la memoria del servidor (`lib/almacen.ts`). Es suficiente para la misión, pero **se borra al reiniciar el servidor** (y en Vercel, cuando se reinicia la función). Una base de datos real queda fuera del alcance.
- La propia app consume la API desde `/mis-recetas` con TanStack Query: `useQuery` para la lista, `useMutation` para crear y borrar, e `invalidateQueries` para refrescar la lista después.

## 🧪 Tests (`npm test`)
15 tests con Vitest:
- `lib/logic.test.ts`: limpieza de las recetas de TheMealDB (ingredientes vacíos, valores por defecto, `null`, enlace de YouTube).
- `lib/recetaSchema.test.ts`: reglas de Zod (receta buena, nombre corto, minutos vacíos, «vegana» con huevos).
- `app/api/mis-recetas/route.test.ts`: la API llamando a `GET` y `POST` directamente (200, 201 y 400 sin guardar nada).
- `components/PantryChecklist.test.tsx` (React Testing Library): al marcar un ingrediente baja el contador; con todo marcado sale «¡Lo tienes todo, a cocinar!».

## 📁 Estructura
```
Mision_6/
├── REGISTRO_SUPERVISION.md      # lo que le pedí al agente, sus fallos y cómo los detecté
├── next.config.ts               # fotos permitidas de TheMealDB y carpeta raíz
├── vitest.config.mts            # configuración de los tests
└── src/
    ├── app/
    │   ├── layout.tsx           # layout raíz: Navbar + children + Footer, fuentes, tema
    │   ├── page.tsx             # portada
    │   ├── globals.css          # sistema de diseño de la M5 (Tailwind v4)
    │   ├── error.tsx · not-found.tsx
    │   ├── recetas/             # layout anidado, lista, loading, error
    │   │   └── [id]/            # ruta dinámica: page + not-found
    │   ├── mis-recetas/         # página de Mi recetario
    │   └── api/mis-recetas/     # Route Handlers: route.ts y [id]/route.ts
    ├── components/              # Navbar, Footer, BotonEnlace, RecipeCard, ThemeToggle,
    │                            # PantryChecklist, RecipeForm, MyRecipesList, Proveedores
    └── lib/                     # mealdb.ts (TheMealDB), logic.ts, tipos.ts,
                                 # recetaSchema.ts (Zod), almacen.ts, misRecetasApi.ts
```

---

## 🚀 Despliegue
* La web está publicada en **Vercel**: https://mision-6-boss-final.vercel.app/
* Es un proyecto de Vercel propio conectado a este repositorio, con **Root Directory = `Mision_6`** (el repo tiene todas las misiones y Vercel solo tiene que construir esta).
* Cada `git push` a `main` vuelve a desplegar la web sola.
* En Vercel la parte de servidor funciona igual que en local (Server Components y la API). Lo único distinto: «Mis recetas» se guarda en memoria, así que las recetas se pierden cuando Vercel apaga el servidor por estar sin uso.

---

## 🤖 Uso de IA
Esta misión la he hecho en **modo agente**: el código lo ha escrito **Claude (Anthropic)** en mi carpeta del proyecto y yo he dado las instrucciones, lo he revisado, lo he probado en mi portátil y me lo he estudiado archivo a archivo. El detalle completo, fase a fase, está en [`REGISTRO_SUPERVISION.md`](./REGISTRO_SUPERVISION.md).

* **Instrucciones principales (resumidas):**
  1. *«Primero dime en qué se va a basar la misión y cómo se va a repartir todo.»* → plan por fases.
  2. *Crear el proyecto Next 16 con TypeScript, Tailwind y `src/`, sin Cache Components.*
  3. *Pasar la Culinary Odyssey de la M5 a Next: layout raíz, portada, `/recetas` con layout anidado, `/recetas/[id]` y los estados de carga, error y «no existe», pidiendo los datos en el servidor.*
  4. *Hacer una API propia para «Mis recetas» y la página con el formulario de la M4.*
  5. *Tests con Vitest y este README.*
  6. *Revisarlo y explicármelo archivo a archivo (con un documento de estudio) y después subirlo a GitHub y desplegarlo en Vercel.*
* **Dónde se equivocó el agente y cómo lo detecté:**
  * El comando para crear el proyecto no llevaba `--no-cache-components` y Next lo dejó activado (con eso el build falla). Lo vi en la salida de la terminal («Using defaults … --cache-components») y se quitaron esas líneas de `next.config.ts`.
  * Al arrancar, Next avisaba de que había dos `package-lock.json` y cogía mal la carpeta raíz; se arregló con `turbopack.root`.
  * En la M4 los minutos usaban `z.coerce.number()`; con TypeScript el tipo del formulario no cuadraba, así que se cambió a `valueAsNumber` en el input.
  * La lista de «Mis recetas» se vaciaba cada vez que Next recargaba el código al guardar un archivo; se guardó en `globalThis`.
  * Al probar, creé una receta, la borré y la siguiente salió con el id 3 en vez del 2. Pensé que era un fallo, pero no: el contador de ids solo sube, para que un id nunca apunte a dos recetas distintas. Lo dejé así a propósito.
* **Comprobaciones:** antes de escribir `error.tsx` y los `route.ts`, el agente leyó la documentación que trae Next 16.5 en `node_modules/next/dist/docs` (en esta versión el botón de reintentar usa `retry()`, no `reset()`, y `params` es una promesa también en los Route Handlers). Pasó `tsc`, `eslint` y los tests sin errores, y probó la API con peticiones reales (200, 201, 400, 204, 404). En mi portátil ejecuté `npm install` y `npm test` (15 passed). Yo probé la web en mi navegador, en local y en Vercel: portada, búsqueda, categorías, una receta, una receta que no existe (`/recetas/1`), el modo oscuro y crear y borrar recetas en «Mi recetario».

---

## 🩺 Autopsia del código
1. **Pedir los datos en el servidor y no con `useEffect`**
   * **Decisión:** la portada, la lista y cada receta son Server Components `async` que hacen `await` a TheMealDB antes de mandar la página.
   * **Alternativa descartada:** pedirlos en el navegador como en la M3–M5 (`useEffect` o TanStack Query). Funciona, pero la página llega vacía y hay que gestionar a mano el «Cargando…»; además el código de las peticiones viaja al navegador.
2. **Guardar «Mis recetas» en memoria y no en una base de datos**
   * **Decisión:** una lista en `lib/almacen.ts` detrás de los Route Handlers.
   * **Alternativa descartada:** una base de datos real (o seguir con json-server). Sería persistente, pero añade instalación y configuración que la misión no pide. La contrapartida es que las recetas se pierden al reiniciar el servidor.
3. **Buscador con `<Form>` de Next en vez de un componente de cliente**
   * **Decisión:** el buscador es un formulario GET que cambia la URL (`/recetas?q=pasta`) y la página lee `searchParams`.
   * **Alternativa descartada:** un input con `useState` y `onChange`. Obligaría a poner `"use client"` y la búsqueda no quedaría en la dirección (no se podría compartir ni volver atrás).
