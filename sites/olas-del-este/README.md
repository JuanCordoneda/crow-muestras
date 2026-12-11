# Olas del Este · escuela de surf en Punta del Este (demo)

Muestra para la escuela de surf Olas del Este (Punta del Este). Hoy no tienen web propia; los alumnos
reservan y pagan en AimHarder, y la web no lo reemplaza: todos los botones de reserva llevan ahí. Un solo
`index.html` con el CSS y el JS dentro, sin librerías. `og.jpg` es la miniatura al compartir (captura de
la portada).

- **Lo real:** nombre, Punta del Este, 5,0 en Google con 76 reseñas, reservas y pagos por AimHarder,
  tipos de clase (iniciación, perfeccionamiento, privadas, grupales; niños y adultos), tabla y traje
  incluidos. Precios: «a consultar».
- **Lo de ejemplo:** los textos de cada clase y de «Por qué con nosotros» son una propuesta. La portada
  (mar, sol, surfista) es SVG/CSS propio.
- **Fotos (`img/`):** son de Pexels, con licencia libre para uso comercial y sin obligación de citar al
  autor, y en la página llevan el cartel «Foto de ejemplo». No son de la escuela. Cuando lleguen las
  fotos reales, se reemplaza el archivo con el mismo nombre y se borra su `<span class="ej">`.
  - `iniciacion.jpg`, `privadas.jpg`, `galeria-1/3/4.jpg`: serie de Kampus Production (pexels.com/photo/6299949,
    6299964, 6299961, 6299942, 6299963)
  - `perfeccionamiento.jpg`: pexels.com/photo/16354188 · `grupales.jpg`: Elle Hughes, pexels.com/photo/1549196 ·
    `galeria-2.jpg`: pexels.com/photo/1650732
- **Por completar** (marcado en amarillo como `[completar]` en la página): duración de cada clase, edad
  mínima de los chicos, certificaciones de los instructores, cómo trabajan la seguridad, punto de
  encuentro y ubicación exacta del mapa, horarios y temporada, email e Instagram, y tres respuestas de
  las preguntas frecuentes (edad de los chicos, si hay que saber nadar, qué pasa si el mar no está para
  clase).
- **El mar ahora:** olas, período, viento y temperatura del agua en vivo, de Open-Meteo (gratis, sin
  clave). Es el pronóstico general frente a Punta del Este, no el de su playa. Si no carga, quedan
  guiones y un aviso.
- **Barra fija** (Reservar en AimHarder + WhatsApp): aparece cuando los botones de la portada salen de
  la pantalla, para no tapar el mar en el celular.
- **Links:** `AIMHARDER`, `WHATSAPP` e `INSTAGRAM` van al principio del `<script>`. Sin link de
  AimHarder, los botones de reserva muestran un aviso; sin número, WhatsApp se abre con el mensaje listo
  y deja elegir el contacto.
- **Idiomas:** español, portugués (Brasil) e inglés, con el selector ES · PT · EN de la cabecera (o
  `?lang=pt` / `?lang=en` en el link). Las traducciones están en la tabla `T` del `<script>`: cada texto
  en español con su versión [portugués, inglés]. Si se cambia un texto en el HTML, hay que cambiar su
  entrada en `T`, si no queda en español. Las marcas `[completar]` no se traducen.
