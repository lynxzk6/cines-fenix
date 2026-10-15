# Verificación de la primera versión

Realizada el 15 de octubre de 2026 en Windows, con Node 24.19.0.

## Compilación y lógica

- `npm run build`: compilación de producción correcta.
- `npm run typecheck`: sin errores de TypeScript.
- `npm test`: cuatro pruebas aprobadas. Cubren el cambio de día en Argentina, fin de año, año bisiesto, identificadores únicos, ausencia de precios/stock y estados sin funciones.
- Inicio, seis fichas de película y página informativa: HTTP 200. Slug de película inexistente: HTTP 404.

## Navegador

- Anchos comprobados: 1920, 1440, 1280, 1024, 768, 390 y 375 px. Sin desborde horizontal de documento. El selector de fechas tiene desplazamiento horizontal propio en móvil.
- Revisión visual de portada, cartelera, próximos títulos, horarios, ficha de película y diálogo. Capturas en `docs/capturas/`.
- Género Animación devuelve Robot salvaje y Flow; búsqueda inexistente muestra un estado vacío con recuperación.
- Filtro de funciones por Flow y quinto día: sin funciones, recuperación a la programación inicial correcta.
- Último día: estado vacío global. Próximos títulos: sin funciones y sin botones de tráiler inventados.
- Menú móvil: abre/cierra, enlaza a las secciones y se cierra al elegir un enlace.
- Logotipo: vuelve al inicio también desde una sección de la página principal.
- Diálogo: abre con contexto de película, fecha y horario; Tab/Shift+Tab circulan dentro; Escape cierra y devuelve el foco al horario de origen.
- Enlaces oficiales de compra con `target="_blank"` y `rel="noopener noreferrer"`. No se ejecutaron compras ni se enviaron datos.
- Se corrigió la advertencia de Next sobre scroll suave con `data-scroll-behavior`.

## Alcance

La revisión responsive corresponde al navegador integrado con cambios de viewport, no a dispositivos físicos. El soporte de movimiento reducido está implementado en CSS. No se realizó una auditoría WCAG exhaustiva ni medición Lighthouse en un hosting de producción. La cartelera y sus horarios siguen siendo datos de demostración.
