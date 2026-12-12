# Registro de supervisión del agente (M6 · Boss Final)

Modo: **agente de código** (Claude Code). Yo doy las instrucciones, reviso lo que escribe y lo pruebo en mi portátil.
Aquí apunto, por fase: qué le pedí, qué hizo, dónde se equivocó y cómo lo detecté.

## Fase 1 · Crear el proyecto (09/12/2026)
- **Instrucción:** crear un proyecto Next.js 16 con App Router, TypeScript, ESLint, Tailwind y carpeta `src/`, sin React Compiler ni Cache Components.
- **Fallo 1 (comando incompleto):** el comando que me dio el agente no llevaba `--no-cache-components`. `create-next-app` 16.5 lo activa por defecto y lo dejó en `next.config.ts` (`cacheComponents` y `partialPrefetching`). El PDF de la U6 avisa de que con eso `npm run build` falla. **Cómo lo detecté:** en la salida de la terminal aparecía `--cache-components` en «Using defaults». **Solución:** el agente borró esas dos líneas de `next.config.ts`.
- **Fallo 2 (no era del agente):** la instalación se cortó con `npm error code EALLOWSCRIPTS` porque `create-next-app` le pasa a npm 11.19 una opción que ya no acepta. Los archivos se habían creado igualmente. **Solución:** ejecutar `npm install` a mano dentro de la carpeta.
- **Aviso al arrancar:** `npm run dev` avisó de que había dos `package-lock.json` (el de la carpeta del repo y el de `Mision_6`) y cogió como raíz la carpeta de arriba. **Solución:** el agente puso `turbopack.root` en `next.config.ts` apuntando a `Mision_6`.

## Fase 2 · Layout, portada y rutas de recetas (09/12/2026)
- **Instrucción:** pasar el diseño de la M5 a Next (layout raíz con Navbar y Footer, portada) y crear `/recetas` (layout anidado con buscador y categorías), la ruta dinámica `/recetas/[id]`, `loading.tsx`, `error.tsx` y `not-found.tsx`. Que los datos de TheMealDB se pidan en el servidor.
- **Comprobación del agente:** antes de escribir `error.tsx` leyó la documentación que trae Next 16.5 en `node_modules/next/dist/docs` (lo pide el `AGENTS.md` que genera Next). En esta versión la función para reintentar se llama `retry()` y no `reset()`, que era la que usaban las versiones anteriores. Con la versión antigua el botón «Reintentar» no habría vuelto a pedir los datos.
- **Decisiones (cambios sobre el plan):** el buscador no es un componente de cliente, sino un `<Form>` de Next (formulario GET que lleva a `/recetas?q=...`), así que funciona sin JavaScript. En vez de «favoritos» (que obligaba a leer `localStorage` durante el render) la parte interactiva del detalle es el «Modo despensa» de la M3, que recibe los ingredientes del servidor por props. El botón de tema no usa `useState`: cambia la clase `dark` de `<html>` y el icono lo elige Tailwind.

## Fase 3 · Mi API y «Mis recetas» (10/12/2026)
- **Instrucción:** crear una API propia con Route Handlers (`/api/mis-recetas` con GET y POST, `/api/mis-recetas/[id]` con GET y DELETE) y una página `/mis-recetas` que la use, con el formulario de la M4 (React Hook Form + Zod + TanStack Query). Añadir un `error.tsx` general. Los paquetes los instalé yo con `npm install`.
- **Comprobación del agente:** leyó `route.md` en la documentación de Next 16.5: en un `route.ts` el `params` también es una promesa y se tipa con `RouteContext<'/ruta'>`.
- **Decisiones:**
  - Las recetas se guardan en la memoria del servidor (`lib/almacen.ts`), no en una base de datos. Se borran al apagar el servidor; lo explico en el README.
  - La lista se guarda en `globalThis` porque, al guardar un archivo, Next recarga el código y una variable normal se vaciaba.
  - Zod valida dos veces: en el formulario (para avisar al usuario) y en el POST de la API (para no fiarse del navegador). Si falla, la API responde 400.
  - En la M4 los minutos usaban `z.coerce.number()`. Con TypeScript eso hace que el tipo del formulario no cuadre, así que ahora el input usa `valueAsNumber` y el esquema `z.number()`.
- **Prueba del agente:** arrancó el servidor y probó la API: GET 200, POST 201, POST con datos mal 400, GET de una 200, DELETE 204 y GET de la borrada 404. `tsc` y `eslint` sin errores.

## Fase 4 · Tests, README y limpieza (10/12/2026)
- **Instrucción:** «haz toda la misión» y después la revisamos y la estudio archivo a archivo.
- **Tests:** 15 tests con Vitest (+ React Testing Library) en 4 archivos: `logic.ts`, el esquema de Zod, la API (`GET`/`POST` llamados directamente) y el Modo despensa (marcar una casilla cambia el contador).
- **Fallo detectado al instalar:** `npm` no dejaba instalar Vitest 5 porque el proyecto traía `@types/node@20` y Vitest pide la 22 o superior. **Solución:** subir `@types/node` a la 24.
- **Detalle de los tests de componentes:** sin `globals: true`, React Testing Library no limpia la pantalla entre tests solo; se añadió `cleanup()` en `vitest.setup.ts`.
- **README** nuevo (rutas, servidor/cliente, API con códigos, tests, uso de IA y autopsia). **Limpieza:** se quitaron de `public/` los 5 SVG de la plantilla, que no se usaban.

## Fase 5 · Revisión, estudio y despliegue (12/12/2026)
- **Supervisión:** ejecuté `npm install`, `npm test` (15 passed) y `npm run dev`, y probé /mis-recetas (guardar, error de nombre vacío, borrar).
- **Duda que me surgió al probar:** tras crear y borrar una receta, `/api/mis-recetas/2` daba 404 y la nueva era la 3. No es un fallo: el contador de ids solo sube (como un autoincremento), para que un id nunca apunte a dos recetas.
- **Estudio:** revisé uno a uno los archivos 20-29 y los 4 tests, cada uno explicado en el documento de estudio.
- **Fallo de Claude en el documento:** un dibujo nuevo reutilizó un id ya usado (`fMapa`) y no se veía; lo vi al revisarlo y le pedí que lo arreglara con un id propio.
- **GitHub y Vercel:** hice los commits 193fa4c y 11ec54c y creé un proyecto nuevo en Vercel con Root Directory `Mision_6` → https://mision-6-boss-final.vercel.app/ (no toqué el proyecto antiguo del mismo repo).
