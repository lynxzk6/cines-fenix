# Cines Fénix — cuatro versiones comparables

Estado: A, B y C implementadas y verificadas localmente el 19/10/2026.

### Selector claro/oscuro de Minimalista

La barra superior de C incluye botones Claro/Oscuro, accesibles por teclado y con `aria-pressed`. Claro es el valor inicial. La preferencia se guarda en `localStorage` (`fenix-minimalista-color-mode`), se conserva al navegar/recargar y se sincroniza entre pestañas del mismo origen. Si el almacenamiento está bloqueado, el control funciona en memoria. No cambia Original, A ni B.

`components/proposals/color-mode.tsx` gestiona el control y la preferencia. `data-color-mode` en el contenedor de C selecciona los tokens de fondo, texto, acento y acciones; el logo cambia al SVG claro aprobado en modo oscuro. Las imágenes conservan colores y superposiciones independientes. No se usan filtros para invertir colores.

Verificado: build estático y TypeScript aprobados; persistencia tras recarga, ficha de película, selector con Enter, diálogo oscuro y móvil a 375 px sin desbordamiento. Medición DOM de 45 textos/controles sobre fondos sólidos por modo: mínimos 5.34:1 en claro y 8.24:1 en oscuro. Esta medición no incluye todo texto sobre fotografías ni constituye una auditoría WCAG completa.

## Abrir

Desde la raíz del proyecto:

```powershell
npm.cmd run dev -- --port 3001
```

Abrir http://127.0.0.1:3001/comparar/ . En otras terminales, `npm run dev -- --port 3001` también funciona. El servidor debe seguir abierto. El puerto 3001 evita interferir con una sesión del original en 3000.

| Versión | Ruta | Dirección |
| --- | --- | --- |
| Original | `/` | Diseño y branding anteriores |
| A | `/propuestas/premium/` | Negro cálido, vino, oro mate, Libre Baskerville; portada panorámica y ritmo editorial |
| B | `/propuestas/inmersiva/` | Carbón, rojo Fénix, marfil y oro mate, Inter con pesos fuertes; imagen recortada en contenedor, tarjetas horizontales y funciones agrupadas |
| C | `/propuestas/minimalista/` | Marfil, carbón y rojo; Inter con acento cursivo editorial, portada dividida y líneas finas |

Cada propuesta tiene las seis fichas en `/propuestas/<design>/peliculas/<slug>/` y su página informativa. El comparador preserva la ruta de película y el ancla al cambiar de versión. No preserva búsquedas, filtros ni un diálogo abierto entre versiones; cada iframe carga su propia instancia.

## Preservación

- Rama de trabajo: `codex/propuestas-visuales`.
- Base original conservada en Git: `68ba27f44a716f01490a76d854b456f62afe756a`.
- Sin cambios en `globals.css`, página de inicio original, Hero, Header, Footer, Brand, datos, utilidades, imágenes originales ni manifiesto de hosting.
- Los únicos ajustes sobre componentes anteriores son la sustitución del import de Link por un adaptador de rutas en cinco archivos y el envoltorio de layout. No cambian su contenido, diseño ni lógica. En rutas originales, el adaptador devuelve los mismos destinos.
- No se publicó ni se modificó el sitio público existente. La salida `out/` es una compilación local, no un despliegue.
- No utilizar el identificador de `.openai/hosting.json` para publicar esta comparación sobre el sitio original. Para una comparación pública independiente, preparar otra identidad de hosting en un checkout separado.

## Arquitectura y recursos

- `src/components/proposals/config.ts`: identificadores de diseño.
- `shell.tsx`: selecciona la cabecera y pie según ruta. Para `/` conserva los componentes originales.
- `variant-link.tsx`: mantiene enlaces reales, apertura en pestaña y navegación dentro de la variante.
- `hero.tsx`: composición introductoria con contenido compartido y dirección por variante.
- `proposals.css`: estilos limitados a `.proposal`, tokens semánticos por diseño y reglas responsive. No requiere dependencias nuevas.
- `src/app/comparar/page.tsx`: selector exterior e iframe del mismo origen, para que incluso el original se vea sin un selector superpuesto.
- `src/app/propuestas/[design]/`: inicio, fichas reutilizadas, metadatos y página informativa.
- Cartelera, funciones, diálogos, datos y secciones secundarias se reutilizan; no hay tres copias de la lógica.
- `public/brand/identidad-A-v1/`: SVG originales del ZIP, fuentes, licencias, guía y tokens. Cabeceras/pies usan horizontal oscuro en A/B y horizontal color en C, a 240 px, proporción natural. No se editaron trazados ni colores del logo. El favicon nuevo sólo corresponde a las propuestas.
- Inter ya estaba instalada. Libre Baskerville se carga localmente desde el paquete de identidad. No se generan imágenes ni logos.

## Verificación ejecutada

- `npm.cmd run build`: pasó al finalizar A, B y C.
- `npm.cmd run build:share`: pasó con 36 páginas estáticas; incluye las 18 fichas de las variantes.
- `npm.cmd run typecheck`: pasó.
- `npm.cmd test`: 4 pruebas existentes aprobadas (fechas argentinas, cambios de mes/año, datos demo y funciones vacías).
- Navegador: A escritorio/móvil, filtro de animación, diálogo y menú; B escritorio/móvil, búsqueda, cambio de fecha vacío, ficha y corrección de superposición del póster; C escritorio/móvil, búsqueda vacía, filtro de película, horarios y menú.
- Diálogo C: foco inicial en cerrar, Shift+Tab desde cerrar a Seguir explorando, Escape y devolución del foco al horario.
- Comparador: abrir Duna desde B y cambiar a C conserva la ficha. Original mantiene branding y no tiene contenedor `.proposal`.
- Anchos medidos para las tres portadas: 375, 390, 768, 1024, 1440 y 1920 px; sin desbordamiento del documento. Ver `capturas/responsive.json`. No equivale a una inspección visual exhaustiva de todas las páginas en todos los tamaños.
- Capturas de escritorio y móvil en `capturas/`. Consola de navegador sin errores observados en la revisión.
- CSS contempla `prefers-reduced-motion`; no se agregaron librerías de animación.

## Continuidad

Las tres propuestas están completas para revisión de diseño. No hay pasos de implementación interrumpidos. Para continuar: elegir una dirección con el cliente, ajustar sobre sus rutas y estilos, verificar únicamente los flujos afectados y repetir build/typecheck. La programación sigue siendo demostrativa. Integración con boletería, contenido oficial, administración y publicación comercial quedan fuera de esta entrega, igual que en el original.

Archivos anteriores modificados: `src/app/layout.tsx`, `src/app/acerca-del-prototipo/page.tsx`, `src/app/peliculas/[slug]/page.tsx`, `src/components/movie-card.tsx`, `src/components/schedule.tsx`, `src/components/home-sections.tsx`. Archivos nuevos: rutas `comparar`, rutas `propuestas`, carpeta `components/proposals`, recursos `public/brand/identidad-A-v1` y esta documentación.

## Ajuste de paleta de marca

Las tres variantes usan rojo oficial #B50926 en acciones principales, vino #6F1730 en hover, marfil #FFF9EF y oro mate #C79A52 en acentos legibles sobre oscuro. Se retiraron lima, fondos verdosos y rosa del modo oscuro. B conserva su composición expresiva mediante una banda roja en el titular; C oscuro usa texto marfil con subrayado rojo. Los SVG aprobados no se recolorearon. El original conserva su paleta.

Verificación posterior al ajuste: build:share con TypeScript aprobado; 29 textos/controles medidos por variante (A, B, C claro y C oscuro), todos >=4.5:1 sobre fondos sólidos. Esta comprobación sustituye los valores puntuales de contraste de la primera iteración del selector.
