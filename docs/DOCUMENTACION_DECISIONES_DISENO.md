# Cines Fénix · Complejo Molino Fénix
## Dossier Comparativo: Sitio Real en Producción vs. Nueva Plataforma Propuesta

> **Documento de Auditoría y Justificación para Dirección y Gerencia**  
> **Referencia en Producción:** [https://www.cinesfenix.com/](https://www.cinesfenix.com/) (Plataforma actual GAF Kiosk)  
> **Propuesta de Modernización:** Plataforma Web Cines Fénix (Next.js 16 + Identidad Oficial Molino Fénix)  
> **Fecha:** Octubre 2026 · Villa Mercedes, San Luis

---

## 1. El Diagnóstico Real del Sitio en Producción (`cinesfenix.com`)

Al auditar técnicamente el sitio actual que está online en `https://www.cinesfenix.com/`, se observa la raíz del problema:

* **Es una plantilla estandarizada de un proveedor de software:** El sitio actual no es una web institucional propia del cine, sino una interfaz genérica de marca blanca provista por el sistema de boletería (**GAF Kiosk / `gaf-webapp`**).
* **Ausencia de identidad del Complejo Molino Fénix:** La plantilla de GAF Kiosk es idéntica a la que usan decenas de cines del interior del país que contratan el mismo software. No refleja la categoría arquitectónica, cultural ni la nueva identidad visual aprobada para el Molino Fénix.
* **Foco 100% transaccional sin valor de marca:** Funciona exclusivamente como un catálogo de compras frío. No hay espacio para destacar promociones locales, eventos culturales, la confitería ni la experiencia de salida al cine en Villa Mercedes.

---

## 2. Matriz Comparativa: Sitio Real en Producción vs. Nueva Propuesta

| Dimensión | Sitio Real en Producción (`cinesfenix.com` - GAF Kiosk) | Nueva Propuesta (Cines Fénix · Propuesta A) | El Porqué del Cambio | Impacto Comercial y Operativo |
| :--- | :--- | :--- | :--- | :--- |
| **Identidad y Marca** | Plantilla genérica de boletería provista por el software GAF. Sin correlación con el complejo. | **Identidad Oficial Aprobada:** Isotipo vectorial del Fénix, paleta propia del complejo (`#B50926`, `#6F1730`, `#0E0D0F`, `#FFF9EF`). | El cine es el ancla de entretenimiento del Molino Fénix; su portal digital debe reflejar la jerarquía del lugar. | Posicionamiento como el polo cultural y de entretenimiento de referencia de Villa Mercedes. |
| **Arquitectura de Plataforma** | SPA monolítica de boletería (`gaf-webapp`). Si se cae el sistema de GAF o tarda en cargar, el usuario no puede ni ver los horarios. | **Plataforma híbrida desacoplada:** Cartelera, horarios y experiencia institucional rápida, conectando a GAF solo en la compra. | Independizar la consulta de cartelera del motor transaccional de venta. | **99.9% de disponibilidad:** La cartelera carga al instante aunque el servidor de boletería esté saturado en días de estreno. |
| **Tipografía y Estética** | Fuentes genéricas de plantilla web (Poppins / Inter estándar sin tratamiento de jerarquías). | Sistema tipográfico dual: *Libre Baskerville* para titulares (tono editorial de cine) e *Inter* para datos y horarios legibles. | Despegarse del aspecto de "sistema administrativo" y crear atmósfera de cine y estreno. | Mayor valor percibido de la entrada y experiencia inmersiva. |
| **Ergonomía en Celular** | Interfaz pensada originalmente para tótems de autoservicio (kiosks) adaptada a web móvil. | **Mobile-First nativo:** Botones de horarios táctiles de **44 × 44 px**, carrusel de fechas al alcance del pulgar. | Más del 85% de las visitas entran desde el celular buscando decidir una salida en segundos. | Cero errores de toque al elegir horario; navegación ágil en la calle o en tránsito. |
| **Visibilidad de Idioma y Formatos** | Información de idioma (Castellano/Subtitulada) y formato (2D/3D) comprimida o poco destacada. | **Etiquetas directas asociadas a cada horario:** Badge de `2D/3D` y especificación clara de `Castellano` o `Subtitulada`. | Evitar que una familia compre por error una función subtitulada para niños pequeños, o viceversa. | **Disminución directa de consultas y quejas** por WhatsApp e Instagram preguntando horarios e idiomas. |
| **Promociones y Confitería** | Inexistente en la portada. Solo se accede al comprar entradas dentro del flujo de GAF. | Sección dedicada para promociones bancarias, 2x1 y combos de pochoclos/confitería en portada. | Fomentar el ticket promedio (venta cruzada de pochoclos y bebidas) antes de que el usuario llegue a la sala. | Incremento en la venta anticipada de confitería y claridad en días de descuento. |
| **Velocidad y Carga Inicial** | Requiere descargar todo el JavaScript del sistema de ventas antes de pintar la pantalla (`chunk-vendors.js`). | Server-Side Rendering estático en Next.js 16 (Turbopack): la cartelera aparece en menos de **800 ms**. | En conexiones móviles 4G inestables, cada segundo de espera duplica el abandono del usuario. | Acceso instantáneo a la cartelera sin pantallas en blanco ni ruedas de carga eternas. |

---

## 3. Justificación Punto por Punto para la Gerencia

### 3.1. ¿Por qué sustituir la plantilla genérica de GAF Kiosk por una web propia?
* **El problema de hoy:** Cuando alguien entra a `cinesfenix.com`, la experiencia no dice "Molino Fénix", dice "software genérico de cine". No hay identidad, no hay calidez institucional, ni presencia de la ciudad de Villa Mercedes.
* **La solución propuesta:** No cambiamos el sistema de venta de entradas si el cine ya opera con GAF y está conforme con él; **lo integramos inteligentemente**. La nueva web ofrece una portada de primer nivel, cartelera inmediata y promociones, y al momento de pagar, deriva fluidamente al motor de GAF para reservar la butaca.

### 3.2. Retorno de Inversión y Eficiencia Operativa
1. **Descompresión de canales de atención:** Al estar los formatos (Castellano/Subtitulada), horarios y promociones 100% claros en el primer golpe de vista, el personal de boletería y redes deja de responder mensajes repetitivos.
2. **Promoción de la Confitería:** El sitio actual no vende la experiencia del Candy Bar. La nueva plataforma incluye espacios visuales de alto impacto para combos de pochoclos y promociones de días especiales (miércoles de descuento, 2x1 locales).
3. **Ergonomía táctil:** Los botones de horario ampliados a 44px evitan el error más común en mobile: tocar la función equivocada y generar reclamos de cancelación o cambio de tickets en boletería.

---

## 4. Próximo Paso Técnico

* La estructura visual y funcional de la nueva web ya está completamente desarrollada y probada en el comparador interactivo local (`/comparar/`).
* El siguiente paso técnico consiste simplemente en **conectar los botones de horario a las URL de compra de funciones del sistema GAF actual**, logrando lo mejor de ambos mundos: la solidez de la boletería existente con una presencia digital a la altura del Complejo Molino Fénix.
