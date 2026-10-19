# Catálogo de Skills de Diseño y Frontend · Cines Fénix

Este directorio contiene un conjunto curado de **12 skills de diseño y frontend profesional** descargadas directamente de los repositorios open-source de **Anthropic**, **Jakub Krehel** y **Addy Osmani**.

Están configuradas en `.agents/skills/` (y vinculadas aquí en `skills/`) para que cualquier modelo (Sol, Astra, Claude o Antigravity) pueda utilizarlas como referencia técnica y estética.

---

## Índice de Skills Instaladas

### 🎨 1. Dirección de Arte & Estética (Evitar "AI Slop")
* [**`frontend-design`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/frontend-design/SKILL.md) *(Anthropic)*:
  Obliga al modelo a pensar como un diseñador gráfico senior: define paletas con personalidad, jerarquía tipográfica y evita los layouts genéricos y aburridos que suelen generar las IAs por defecto.
* [**`better-ui`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-ui/SKILL.md) *(Jakub Krehel)*:
  Detalles de acabado visual: estados hover, active, focus, sombras sutiles, microinteracciones y superficies modernas.
* [**`better-layout`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-layout/SKILL.md) *(Jakub Krehel)*:
  Composición editorial, asimetría controlada, ritmo visual y escalas de espaciado basadas en múltiplos armónicos.

---

### ✍️ 2. Tipografía & Color Suizo
* [**`better-typography`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-typography/SKILL.md) *(Jakub Krehel)*:
  Reglas estrictas de escalas tipográficas (*modular scale*), balance de interlineado (*line-height*), emparejamiento de fuentes y jerarquías legibles.
* [**`better-colors`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-colors/SKILL.md) *(Jakub Krehel)*:
  Sistemas de color armónicos (HSL), contraste sobre fondos oscuros y claros, y cómo evitar colores saturados artificiales.

---

### ♿ 3. Accesibilidad & Auditoría de Calidad
* [**`better-accessibility`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-accessibility/SKILL.md) *(Jakub Krehel)*:
  Estándares WCAG 2.2 AA / AAA: ratios de contraste de texto, navegación completa por teclado, anillos de foco visibles y roles ARIA.
* [**`interface-review`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/interface-review/SKILL.md) *(Jakub Krehel)*:
  Checklist exhaustivo para auditar una interfaz antes de mostrarla a un cliente (espaciados, contraste, responsive, jerarquía).
* [**`code-review-and-quality`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/code-review-and-quality/SKILL.md) *(Addy Osmani)*:
  Guía para revisar que el código esté limpio, sin duplicaciones innecesarias ni deuda técnica.

---

### 💻 4. Ingeniería Frontend & Rendimiento
* [**`frontend-ui-engineering`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/frontend-ui-engineering/SKILL.md) *(Addy Osmani)*:
  Patrones limpios en React y Next.js: separación de estado e interfaz, manejo accesible del foco en ventanas modales (`<dialog>`), adaptabilidad móvil real.
* [**`performance-optimization`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/performance-optimization/SKILL.md) *(Addy Osmani)*:
  Optimización de Core Web Vitals (LCP, CLS, INP), carga inteligente de fuentes e imágenes adaptativas.
* [**`better-interface`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/better-interface/SKILL.md) *(Jakub Krehel)*:
  Principios de diseño de interacción, retroalimentación táctil y consistencia de componentes.
* [**`web-artifacts-builder`**](file:///c:/Users/Uknma/OneDrive/Documentos/ChatGPT/Cines%20Fenix/skills/web-artifacts-builder/SKILL.md) *(Anthropic)*:
  Instrucciones para generar artefactos web completos, modulares y autocontenidos.

---

## Cómo usar estas Skills con Sol o cualquier Modelo

Cuando le pidas algo a Sol (o en cualquier chat nuevo dentro de esta carpeta), no necesitás pegar el texto de la skill en tu mensaje. Simplemente decile:

> *"Consultá la skill `skills/interface-review/SKILL.md` y `skills/better-colors/SKILL.md` para auditar la paleta y contraste de la Propuesta A."*

El modelo irá a leer ese archivo directamente en tu carpeta y aplicará todas las reglas de diseño profesional sin que tengas que gastar tus propios tokens escribiéndolas.
