# Tubocás · Tupellets — sitio web

Web corporativa de Tubocás S.L. (Huéscar, Granada) en **español, inglés y árabe**.

## Estructura
Páginas:
- `index.html` — Inicio: presentación, cifras, áreas de negocio, quiénes somos, avance de briquetas, sectores.
- `empresa.html` — Historia, instalaciones y equipo.
- `pellet.html` — Pellet Tupellets, formatos, medio ambiente, calculadora de ahorro y fábrica de pellet.
- `calderas.html` — Productos, fábrica de calderas, casos de éxito y servicio post venta.
- `briquetas.html` — Nueva línea de briquetas de madera.
- `proyectos.html` — I+D+i, grupos operativos y subvenciones.
- `contacto.html` — Datos de contacto, mapa, formulario y preguntas frecuentes.

Recursos:
- `js/i18n.js` — traducciones al inglés (`en`) y árabe (`ar`). El español está en los propios HTML.
- `js/main.js` — cambio de idioma (con RTL para árabe), menú, galerías, calculadora y formularios.
- `css/styles.css` — estilos con los colores del logo (rojo `#DC021B`, gris `#C3BFBC`).
- `img/` — logo e imágenes de la empresa.

El menú, la cabecera y el pie se repiten en cada página: si se cambia uno, hay que cambiarlo en todas.

## Uso
Es un sitio estático: basta con abrir `index.html` o subir la carpeta a cualquier hosting.
Se puede enlazar a un idioma concreto con `?lang=es`, `?lang=en` o `?lang=ar`.

Los formularios abren el correo del visitante con el mensaje dirigido a info@tubocas.net
(no necesitan servidor). Para envío directo, conectar a un servicio de formularios o backend.

La sección **Briquetas de madera** presenta una línea nueva aún no comercializada; los datos
técnicos son orientativos.
