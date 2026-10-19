# Cines Fénix · Propuesta de rediseño

Prototipo local de una web de cine para Villa Mercedes, San Luis. Diseño editorial oscuro, tipografía propia y consulta de películas y funciones. **No es el sitio oficial ni representa su cartelera vigente.**

## Iniciar con npm en Windows

Instalá [Node.js LTS](https://nodejs.org/es/download) (22.18 o superior; recomendado Node 24 LTS), que incluye npm. Abrí la carpeta en VS Code y ejecutá desde su terminal:

```powershell
npm ci
npm run dev
```

Abrí **http://localhost:3000**. Para detener el servidor, presioná `Ctrl+C` en esa terminal.

```powershell
npm run test       # Pruebas del calendario y las funciones demo
npm run typecheck  # Comprobación de TypeScript
npm run build     # Compilación de producción
npm run build:share # Exportación estática para compartir en un hosting
npm start         # Servir la compilación de producción
```

El servidor se limita a la máquina local (`127.0.0.1`). No se requieren claves ni variables de entorno. Si la terminal indica que npm no existe, instalá Node LTS y reiniciá VS Code para que detecte el PATH. En el entorno inicial del proyecto se utilizó temporalmente npm portable dentro de `.tools/` (ignorado por Git), porque solo estaba disponible el Node integrado de Codex.

En esta copia local, mientras `.tools/` esté presente, también podés usar `node .tools/package/bin/npm-cli.js run dev`. En otra computadora usá la instalación estándar de Node y los comandos npm de arriba.

## Stack

- Next.js 16.4.1 con App Router, React 19.3.1 y TypeScript 5.9.3.
- Tailwind CSS 4.3.3: tokens del tema y utilidades. Estilos de composición en `src/app/globals.css`.
- Lucide React para iconos.
- Inter y Cormorant Garamond servidas localmente mediante `next/font/local` y Fontsource. Sin peticiones a Google Fonts.
- `next/image` para tamaños adaptativos, carga diferida y conversión a AVIF/WebP.
- Transiciones CSS discretas con soporte para `prefers-reduced-motion`. No se agregó Motion porque estas interacciones no requieren otra dependencia.

## Rutas y funcionalidades

- `/`: hero, cartelera con género y búsqueda de títulos (ignora tildes), horarios, próximos estrenos, promociones, ubicación y contacto.
- `/peliculas/duna-parte-dos`, `/peliculas/robot-salvaje`, `/peliculas/interestelar`, `/peliculas/flow`, `/peliculas/wicked`, `/peliculas/gladiador-dos`: ficha de película, sinopsis, datos y funciones.
- `/acerca-del-prototipo`: transparencia de la demo y procedencia de los recursos.
- Página 404 personalizada para películas o rutas inexistentes.

Los horarios abren un `<dialog>` nativo con foco contenido, cierre con Escape y retorno de foco. No se procesa una compra ni se crea una reserva. El enlace externo conduce a `https://www.cinesfenix.com/` e informa que se abre otra pestaña. El único tráiler incluido es una URL comprobada del canal oficial de Warner Bros.; las demás fichas no muestran un botón de tráiler sin destino.

## Estructura

```text
src/
  app/           Rutas, metadatos, layout y estilos
  components/    Cabecera, hero, cartelera, horarios, modal y secciones
  data/          Películas, funciones de ejemplo y datos del cine
  lib/           Interfaces y utilidades de fechas
public/images/   Imágenes locales
tests/           Pruebas del calendario argentino y estados vacíos
docs/            Fuentes y validación
```

## Datos y decisiones

La selección editorial incluye películas de distintas fechas para mostrar una propuesta visual, **no estrenos actuales confirmados**. Las etiquetas de formatos e idiomas también son de demostración. La clasificación por edades figura como “A confirmar” para no atribuir una clasificación argentina sin fuente del exhibidor.

Los siete días se calculan en `America/Argentina/San_Luis`. Al abrir la página o volver a la pestaña, el calendario se actualiza en el navegador al día argentino actual, también en la exportación estática. El último día no tiene funciones para probar el estado vacío; Flow tampoco tiene funciones el quinto día. Los próximos estrenos nunca generan funciones. Las horas son ejemplos, sin stock ni precios.

No se inventan teléfonos, redes sociales, beneficios, descuentos, servicios de sala ni precios. Contacto y promociones llevan al sitio oficial. La dirección sigue el brief (Pueyrredón 1650); el sitio oficial consultado indica 1651. Hay que validar esa diferencia antes de publicar.

## Para convertirlo en una solución comercial

1. Validar identidad con el cine, dirección, canales de contacto, accesibilidad física y datos de salas.
2. Recibir programación, clasificaciones oficiales, precios, promociones y material gráfico autorizado del exhibidor.
3. Conectar la cartelera y las funciones con el proveedor de venta. Reemplazar el acceso general por enlaces oficiales a cada función, con errores y estados de disponibilidad reales.
4. Definir gestión de contenidos, hosting, dominio, monitoreo y actualización de cartelera. Agregar backend solo si esa integración lo requiere.
5. Incorporar avisos legales y privacidad según las funciones reales; revisar accesibilidad con usuarios y medir rendimiento en producción.
6. Configurar dominio canónico, Open Graph y sitemap. El prototipo tiene `noindex, nofollow` para no competir con el sitio real.
7. Autorizar o reemplazar todos los afiches y fotogramas antes de un despliegue público. Ver `docs/FUENTES.md`.

No incluye autenticación, base de datos, pagos, reservas simuladas, formularios que no envían datos, ni analítica.

El detalle de las comprobaciones y sus límites está en `docs/VALIDACION.md`.

## Publicación de la vista previa

La configuración de Sites está en `.openai/hosting.json`. `npm run build:share` genera `out/` con el inicio, las seis fichas, la página informativa, estilos, fuentes e imágenes. Esa salida se puede servir como archivos estáticos: no requiere mantener esta computadora encendida. La exportación conserva filtros, fechas y diálogos; las imágenes se sirven como archivos locales sin depender de un optimizador de Next en el servidor.

El aviso de demostración y `noindex, nofollow` se mantienen en la versión compartida. Cambiar el código local no cambia automáticamente la versión publicada: hay que compilar y publicar una nueva versión mediante Sites.

## Comparación de propuestas visuales

Ejecutar `npm run dev -- --port 3001` y abrir http://127.0.0.1:3001/comparar/ para alternar entre Original, Premium, Inmersiva y Minimalista. Ver [estado, arquitectura y validación](docs/propuestas/ESTADO.md). El sitio publicado original no se actualizó.

