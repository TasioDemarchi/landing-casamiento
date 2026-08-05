# Catalina & Tasio — Save the Date

Landing de una sola página para el casamiento, recreando el diseño de un
video de referencia (@maison.paper.studio en TikTok). HTML/CSS/JS puro, sin
build step.

## Ver el sitio

Abrí `index.html` directamente en el navegador, o serví la carpeta con
cualquier servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
```

y entrá a `http://localhost:8000`.

## Fotos y video

El hero usa un video (`assets/intro_polaroid_mockup.mp4`, 4s, sin audio,
autoplay/loop/muted) en vez de fotos — ya está cargado y andando.

Para el resto, el sitio muestra placeholders con rayas diagonales y el
nombre de archivo esperado hasta que agregues las imágenes en `assets/` con
estos nombres:

- `assets/strip-1.jpg` a `assets/strip-4.jpg` — 4 fotos distintas que forman
  la tira tipo fotomatón chica del collage en la sección venue. Horizontal
  4:3, mínimo 600×450px, ideal 900×675px. Si solo hay 3 fotos, se puede sacar
  el cuarto slot del HTML.
- `assets/photo-couple-small.jpg` — foto tipo polaroid, sección venue.
  Cuadrada o vertical, mínimo 400×400px.
- `assets/photo-couple.jpg` — foto de pareja, footer (se muestra en blanco y
  negro, con los bordes difuminados). Horizontal 4:3, mínimo 900×675px. Ya
  está cargada.

No hace falta tocar el código: apenas el archivo exista en esa ruta, el
placeholder desaparece solo.

## Playlist compartida

La sección "Armá la playlist" tiene un link placeholder que hay que
reemplazar por el link real de la playlist compartida (Spotify, etc). Buscá
`PLAYLIST_URL_PLACEHOLDER` en [`index.html`](index.html) (atributo `href` del
link con id `playlist-link`) y reemplazalo por la URL real.

## Alias para regalos

La sección "¿Querés hacernos un regalo?" tiene dos placeholders para
reemplazar por los alias reales (cada uno tiene un botón "Copiar" que copia
el texto tal cual está). Buscá en [`index.html`](index.html):

- `ALIAS_ARS_PLACEHOLDER` — alias en pesos argentinos.
- `ALIAS_USD_PLACEHOLDER` — alias en dólares.

## Conectar el formulario a Google Sheets

El formulario de RSVP (nombre, teléfono y restricciones alimentarias) guarda
las respuestas en un Google Sheet de tu Drive vía un Google Apps Script Web
App. Pasos:

1. Creá un Google Sheet nuevo (va a ser tu planilla de respuestas). En la
   primera fila agregá los headers: `Fecha`, `Nombre`, `Teléfono`, `Celíaco`,
   `Vegano`, `Vegetariano`.
2. En el Sheet: **Extensiones > Apps Script**.
3. Borrá el contenido default y pegá el código de [`google-apps-script.gs`](google-apps-script.gs).
4. **Implementar > Nueva implementación > Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier usuario**.
5. Autorizá los permisos que pida Google y copiá la URL de la web app que te
   da al final (termina en `/exec`).
6. Pegá esa URL en [`script.js`](script.js), reemplazando el valor de
   `GAS_URL` en la primera línea.

Hasta que configures `GAS_URL`, las respuestas del formulario se guardan
igual en `localStorage` del navegador (no se pierden), pero no llegan al
Sheet — vas a ver un warning en la consola recordándotelo.

## Estructura

- `index.html` — las 6 secciones: hero (con video), venue, countdown, CTA,
  footer y el overlay de RSVP con el formulario.
- `style.css` — paleta bordó/crema y tipografías (Alex Brush para script,
  Montserrat para el resto), extraídas del video de referencia.
- `script.js` — countdown en vivo hacia el 17/10/2026, link a Google
  Calendar, apertura/cierre del overlay de RSVP, y el submit del formulario.
- `google-apps-script.gs` — código para pegar en Apps Script (ver arriba).
