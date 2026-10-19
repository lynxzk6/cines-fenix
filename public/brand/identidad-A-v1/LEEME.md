# Cines Fénix · Identidad A · versión 1.0

Comenzar por `guia/guia-identidad.pdf` o `guia/guia-identidad.html`.

## Elegir un archivo
- Principal: `svg/fenix-principal-color.svg` (composición vertical).
- Horizontal: `svg/fenix-horizontal-color.svg` (evolución del lockup seleccionado).
- Compacto: `svg/fenix-compacto-color.svg` (nombre dentro del recipiente).
- Isotipo: `svg/fenix-isotipo-color.svg` (sin texto).
- Para fondo oscuro: sufijo `oscuro` (marfil) o `blanco` (blanco puro).
- Para una tinta sobre claro: sufijo `negro`.
- Menos de 48 px: `svg/fenix-isotipo-micro.svg`; pestañas: `favicon/favicon.svg`.

Todos los SVG de producción contienen formas y trazados reales; no tienen imágenes, filtros, fuentes externas ni texto dependiente de fuentes. El color de los huecos es el fondo sobre el que se coloca el archivo. El favicon sí incluye una base marfil para estabilizar su contraste.

## Editar
Los SVG de producción son editables por nodos, con grupos nombrados. Los originales de la carpeta `originales` conservan texto vivo. Instalar Libre Baskerville (los dos archivos variables de `fuentes`) y utilizar un editor con soporte de fuentes variables. Fénix: peso 700 italic. CINES: peso 600 normal. Las posiciones de cada letra están fijadas para conservar el espaciado. Si se cambia el texto, será necesario recomponerlo; no basta con sustituir letras.

## Tipografías
Libre Baskerville para la marca y titulares; Inter para información. Se incluyen los binarios originales y sus licencias OFL. Fuente: https://github.com/google/fonts/tree/main/ofl/librebaskerville y https://github.com/google/fonts/tree/main/ofl/inter .

## Color
Principal: rojo #B50926, marfil #FFF9EF, carbón #231F20.
Secundaria: vino #6F1730, oro mate #C79A52, piedra #D9D1C5.
HEX/sRGB no es una especificación de tinta física. Convertir con el ICC de imprenta y aprobar prueba. Para negro a una tinta, pedir 100% K.

## Mínimos
Ancho total del SVG: principal 220 px / 50 mm; horizontal 240 px / 50 mm; compacto 192 px / 40 mm; isotipo 48 px / 10 mm. Micro: 16-47 px. Son recomendaciones conservadoras, no una garantía en cualquier soporte. Reserva exterior: 1/4 del ancho visible del cuerpo del recipiente, medida desde el extremo visible de la marca.

## Verificación y alcance
Consultar `verificacion/informe-tecnico.json`. PNG transparentes para uso cotidiano; SVG para escalar e imprimir. No se modificó ni publicó el prototipo web. No se realizó una prueba física de impresión. Las muestras de aplicación son demostraciones.
