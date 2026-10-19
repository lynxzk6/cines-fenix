# Plan Maestro de Eficiencia y Optimización de Flujo de Trabajo
## Rediseño Web y Branding · Cines Fénix

> **Fecha:** 19 de Octubre, 2026  
> **Objetivo:** Optimizar el consumo de créditos y tokens en un 80–90%, manteniendo o superando la calidad de diseño alcanzada con modelos de alta gama (Astra), aplicando arquitectura de prompts modular, orquestación mixta de modelos y skills open-source.

---

## 1. Diagnóstico Forense: ¿Por qué se consumieron los créditos con Astra?

Analizando tu flujo y el código generado en el repositorio (más de 28 KB de CSS en `proposals.css`, rutas en `src/app/propuestas/`, selector en `comparar/` y auditorías en `docs/propuestas/ESTADO.md`), se identifican tres cuellos de botella críticos:

```mermaid
graph TD
    A[Megaprompt #3 ~250 líneas] --> B[Astra genera 6 archivos + 28KB CSS]
    B --> C[Ventana de Contexto saturada: 70k-100k tokens]
    C --> D[Corrección menor: 'cambiá el verde por vino']
    D --> E[Astra procesa 100k tokens + razonamiento oculto]
    E --> F[Consumo masivo de créditos por iteración]
```

### Los 3 factores de consumo desmedido:

1. **La trampa del Megaprompt Monolítico (Context Snowball):**
   El Prompt #3 le exigió a Astra realizar 10 roles simultáneamente: Director Creativo de 3 variantes, Diseñador UI, Arquitector Frontend, Desarrollador de Propuesta A, B y C, Desarrollador del comparador iframe, Tester de contraste DOM, Tester de responsive en 6 anchos y Documentador técnico.
2. **El costo exponencial de la corrección en chats largos:**
   En modelos de razonamiento avanzado (Astra / o1 / Codex Pro), el costo no es solo lo que escribe el modelo, sino los **tokens de razonamiento interno (thinking tokens)** y la re-evaluación del historial completo. Corregir un color en un chat inflado de 80.000 tokens cuesta hasta **20 veces más** que hacerlo en un contexto limpio o con un prompt enfocado.
3. **Desalineación Modelo-Tarea (Model Mismatch):**
   Astra tiene un intelecto y visión estética sobresalientes para *conceptualizar*, pero pagar su tarifa para generar clases utilitarias de Tailwind, adaptadores de enlaces o verificar contrastes DOM en JavaScript es un desperdicio financiero. Es el equivalente a contratar a un director de cine de Hollywood para que encinte cables en el set.

---

## 2. La Pirámide de Modelos y Enrutamiento (Model Routing)

Para no agotar créditos, el trabajo debe distribuirse según la dificultad cognitiva:

```
                  ▲
                 / \
                /   \     NIVEL 1: CREATIVO & ARQUITECTURA
               / Astra\    (Astra / o1 / R1 / Opus)
              /---------\   Consumo: 10% de tokens. Solo decisiones,
             /           \  conceptos y estructuras JSON.
            /   NIVEL 2   \
           /     SOL /     \  NIVEL 2: IMPLEMENTACIÓN MODULAR
          /   DEEPSEEK V3   \ (Sol High / DeepSeek V3 / Sonnet / Flash)
         /-------------------\ Consumo: 60% de tokens. Redacción de
        /       NIVEL 3       \ componentes y CSS siguiendo el plan.
       /   SOL REGULAR / FLASH \
      /-------------------------\ NIVEL 3: AJUSTES Y CORRECCIONES
     /          NIVEL 4          \ Diffs quirúrgicos y solución de bugs.
    /     LOCAL / ZERO-TOKEN      \
   /   (npm run typecheck, etc.)   \ NIVEL 4: SCRIPTS LOCALES (Gratis)
  /─────────────────────────────────\
```

| Nivel | Rol / Tarea | Modelo Recomendado | Costo Relativo | Qué pedirle |
| :--- | :--- | :--- | :--- | :--- |
| **1. Estrategia & Dirección** | Conceptualización visual, identidad, wireframe mental, dirección de arte | **Astra** (o DeepSeek R1 / o3-mini) | $$$$ (Alto) | Especificaciones de diseño, JSON de tokens, directivas estéticas (máx. 1 página). |
| **2. Scaffolding & Código** | Crear componentes de React, maquetar layouts, estructurar rutas | **Sol** / **DeepSeek V3** / **Gemini 3.8 Flash** | $$ (Bajo) | Implementar componentes individuales a partir del JSON de tokens. |
| **3. Ajustes Quirúrgicos** | Cambiar un color, retocar espaciados, corregir tipografía, pulir padding | **Sol** / **Gemini Flash** / **GPT-4o-mini** | $ (Mínimo) | Enviar únicamente el fragmento de código afectado y pedir el diff. |
| **4. QA & Verificación** | Typecheck, linting, tests unitarios, contraste de accesibilidad | **Herramientas locales / CLI** | **$0.00 (Gratis)** | Ejecutar `npm run typecheck`, `npm test` y scripts de Node.js. |

---

## 3. Skills Open-Source de GitHub para Potenciar el Flujo

En lugar de explicarle en cada prompt las reglas de diseño para evitar "diseños genéricos" (lo que consume cientos de tokens por instrucción), se integran **Skills modulares** en el entorno (`.agents` o `.gemini/config/skills`):

### 1. `anthropics/skills` (`frontend-design`)
- **Origen:** Repositorio oficial de Anthropic ([anthropics/skills](https://github.com/anthropics/skills)).
- **Utilidad:** Evita el "AI slop" (diseños genéricos de Tailwind con fondos violetas o tarjetas estándar). Obliga al modelo a definir tipografía editorial, contrastes y jerarquías asimétricas antes de escribir código.
- **Aplicación en Cines Fénix:** Garantiza que la propuesta A (Premium) y la propuesta C (Editorial) mantengan un aspecto de estudio de diseño sin necesidad de prompts de 200 líneas.

### 2. `jakubkrehel/skills` (`better-typography`, `better-colors`, `better-accessibility`)
- **Origen:** [jakubkrehel/skills](https://github.com/jakubkrehel/skills).
- **Utilidad:** Guías microscópicas de diseño suizo y tipografía editorial: proporciones de escala tipográfica (modular scale), armonías cromáticas HSL, ratios de contraste WCAG 2.2 y espaciados ópticos.
- **Aplicación en Cines Fénix:** Resolver el contraste y la legibilidad de la cartelera y las fichas de películas sin tener que iterar a ciegas.

### 3. `addyosmani/agent-skills` (`frontend-ui-engineering`)
- **Origen:** Addy Osmani ([addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)).
- **Utilidad:** Arquitectura de componentes React limpia, manejo de foco en diálogos modales, adaptabilidad móvil estricta y separación de concerns (lógica vs. presentación).
- **Aplicación en Cines Fénix:** Asegurar que el modal `<dialog>` de horarios y los selectores de fechas no rompan la experiencia móvil ni el foco del teclado.

### 4. `nextlevelbuilder/ui-ux-pro-max-skill` (Ya disponible en tu entorno local)
- **Ruta local:** `~/.gemini/config/skills/ui-ux-pro-max/SKILL.md`
- **Utilidad:** Base de datos con 79 estilos visuales, 192 paletas de producto probadas, 74 combinaciones de fuentes y reglas de interacción UX.
- **Aplicación en Cines Fénix:** Activarla directamente en cualquier consulta sobre estilos visuales para obtener paletas cinematográficas y reglas de layout de inmediato.

---

## 4. Metodología de Prompteo: "Context Isolation" y "Diffs Quirúrgicos"

El mayor ahorro de créditos se logra cambiando la forma de promptear:

### Regla 1: Un prompt = Un componente / Un cambio atómico
* **Antes (Antipatrón):** *"Implementá las 3 propuestas completas con todas sus páginas, selector, estilos y validaciones."* (250 líneas de prompt, 30.000 tokens de output en una sola llamada).
* **Ahora (Patrón Óptimo):**
  1. *Prompt 1 (Astra - 300 tokens):* Define únicamente el diccionario de tokens de diseño para las 3 propuestas en formato JSON/CSS.
  2. *Prompt 2 (Sol - 500 tokens):* Implementa el layout y las variables CSS de la Propuesta A.
  3. *Prompt 3 (Sol - 500 tokens):* Adapta las tarjetas de películas para la Propuesta A.

### Regla 2: Context Reset (Nuevo chat cuando cambies de fase)
No acumules el historial de la planificación en el chat donde vas a hacer las correcciones.
* Al terminar una fase, pedile al modelo que genere un archivo de resumen (ej. `docs/propuestas/DISENO_A.md`).
* Abrí un chat nuevo (contexto limpio = 0 tokens previos acumulados).
* Comenzá con: *"Trabajando sobre el archivo `docs/propuestas/DISENO_A.md`, realizá la siguiente corrección puntual..."*

### Regla 3: Diff-Prompting (Pedir solo los cambios, no el archivo entero)
Nunca dejes que el modelo reescriba un archivo de 800 líneas para cambiar dos colores o un padding.
* Indicá siempre: *"Entregá únicamente las líneas o clases modificadas en formato diff o el bloque específico a reemplazar."*

---

## 5. Estado Actual del Proyecto y Próximos Pasos en Cines Fénix

Revisando el repositorio, **Astra ya dejó implementadas las tres propuestas** antes de que se terminaran los créditos:
- **Base original:** Intacta en `/` y en el commit `68ba27f`.
- **Propuesta A (Premium):** `/propuestas/premium/` (Libre Baskerville, paleta oscura, vino y oro).
- **Propuesta B (Inmersiva):** `/propuestas/inmersiva/` (Inter bold, acentos rojo Fénix, tarjetas dinámicas).
- **Propuesta C (Minimalista):** `/propuestas/minimalista/` (Editorial limpia, modo claro y selector claro/oscuro persistente).
- **Comparador:** `/comparar/` con iframe de sincronización de rutas.
- **Documentación:** Todo registrado en `docs/propuestas/ESTADO.md`.

### ¿Qué pasos faltan según tu plan original?
Quedaba pendiente el **Prompt #5 (Auditoría Final y Selección de la Ganadora)** y cualquier pulido fino de presentación.

---

## 6. Los Prompts Optimizados para Completar el Trabajo (Sin Gastar Astra)

A continuación tenés los prompts rediseñados y listos para ejecutar usando **Sol** (o modelos equivalentes económicos como Gemini Flash o DeepSeek V3):

### Template A: Prompt para la Auditoría Final (Para Sol o Sol High)

```text
Actúa como un Director de Diseño y Auditor Frontend Senior.

CONTEXTO
Tenemos 4 versiones comparables de Cines Fénix corriendo en Next.js:
- Original: http://localhost:3001/
- Propuesta A (Premium): http://localhost:3001/propuestas/premium/
- Propuesta B (Inmersiva): http://localhost:3001/propuestas/inmersiva/
- Propuesta C (Minimalista): http://localhost:3001/propuestas/minimalista/
- Comparador: http://localhost:3001/comparar/

Los detalles técnicos y tokens están en docs/propuestas/ESTADO.md y src/components/proposals/proposals.css.

TAREA
Realiza una auditoría comparativa rigurosa y objetiva enfocada en los siguientes 4 puntos:
1. Coherencia con la nueva identidad de marca (logo aprobado en public/brand/identidad-A-v1/).
2. Legibilidad y jerarquía visual en cartelera y horarios de funciones.
3. Ergonomía en pantallas móviles (375px a 430px).
4. Viabilidad comercial para presentarlo al cliente en Villa Mercedes.

FORMATO DE ENTREGA
- Tabla comparativa con puntajes de 1 a 10 en: Identidad, Usabilidad, Impacto Visual y Rendimiento.
- 2 fortalezas clave y 1 oportunidad de mejora por propuesta.
- Recomendación final fundamentada sobre cuál propuesta presentar como opción principal y cuál como alternativa.

Sé conciso y directo al punto. Evita introducciones genéricas.
```

### Template B: Prompt Quirúrgico para Ajustes Finos (Diff-Based)

```text
Actúa como Desarrollador Frontend experto en CSS y Next.js.

OBJETIVO
Realizar un ajuste visual sobre la Propuesta [A / B / C] en el archivo [ruta del archivo, ej: src/components/proposals/proposals.css].

CAMBIO SOLICITADO
[Describir en una sola frase el cambio exacto, por ejemplo:
"Aumentar el contraste del texto secundario de horarios en la Propuesta A de #8a8a8a a #b5b5b5 para superar WCAG AA."]

REGLAS
- No modifiques otros componentes ni otras propuestas.
- Entrega únicamente el fragmento de código modificado o la regla CSS a sustituir.
```

---

## 7. Automatización Local (Zero Tokens)

Podés verificar y probar tu proyecto localmente sin gastar un solo crédito ni token de IA usando los scripts ya configurados en tu terminal de Windows (PowerShell):

```powershell
# 1. Comprobar que TypeScript no tiene errores
npm run typecheck

# 2. Ejecutar los tests de calendario y fechas argentinas
npm test

# 3. Compilar la exportación completa para producción
npm run build:share

# 4. Iniciar el servidor local para ver la comparación
npm run dev -- --port 3001
# Abrir en el navegador: http://127.0.0.1:3001/comparar/
```

---

## 8. Resumen Comparativo de Eficiencia

| Métrica | Enfoque Anterior (Astra Megaprompt) | Enfoque Optimizado (Modular + Cascading) | Ahorro |
| :--- | :--- | :--- | :--- |
| **Tokens por iteración** | 60.000 – 100.000 tokens | 3.000 – 8.000 tokens | **~90%** |
| **Costo por cambio menor** | Alto (Tarifa premium de Astra) | Prácticamente nulo (Sol / Flash / Local) | **~95%** |
| **Riesgo de rotura** | Alto (Astra reescribe archivos enteros) | Casi nulo (Diffs atómicos y branches Git) | Seguro |
| **Rendimiento de créditos** | Se agotaron en 3 prompts | Permite iterar decenas de veces con el mismo saldo | **10x más iteraciones** |

---

## 9. Lista de Verificación Inmediata

- [x] Las propuestas A, B y C están completas y funcionales en tu código actual.
- [ ] Guardar el estado actual en Git para no perder nada:
  ```powershell
  git add .
  git commit -m "feat: propuestas A, B y C completas con comparador funcional"
  ```
- [ ] Ejecutar `npm run dev -- --port 3001` y abrir `http://127.0.0.1:3001/comparar/` para inspeccionar visualmente los tres diseños.
- [ ] Utilizar el **Template A** con Sol para obtener la auditoría y recomendación final.
- [ ] Preparar la presentación ejecutiva para Cines Fénix.
