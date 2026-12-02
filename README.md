# Resort — rama Levit

Rama de trabajo personal de **Levit**. Copia inicial de `main` (Los 12 Apóstoles: `Los-12-Apostofres.html`).

## Flujo
1. Trabaja y haz commits solo en esta rama (`Levit`).
2. Cuando un cambio esté listo, únelo a la rama `Pruebas` para probarlo junto con lo de Saul.
3. Solo lo que ya está probado en `Pruebas` se sube a `main`.

## Estado
- [x] Diseño "Limpio" aplicado a toda la app (letra del sistema, tarjetas redondeadas, un solo azul, claro/oscuro).
- [x] Programa oficial de 3 días cargado (18, 19 y 20 de dic), con Impostor el viernes y el sábado a las 10:30 p. m.
- [x] Reglamento unificado (5 ceros + 8 principios) y tabla de puntos.
- [x] Puntos por actividad (Participé +1, Paso −1), snacks +1, multas con puntos propios, contador ¡UH, UH!.
- [x] Reserva de la cena (pregunta cada día del viaje) y lista de restaurantes editable.
- [x] Decisiones: votación o ruleta (botón "Decidir con la ruleta").
- [x] Barra de 5 botones (Hoy, Votar, Feed, Retos, Impostor); Votar incluye Ruleta y Decisiones.
- [x] Votaciones visibles o secretas, votación previa de visibilidad, opciones guardadas, aprendizaje y lista de decisiones.
- [x] Feed: cámara propia, historias de 2 h (15 por día), publicaciones (10 en total), me gusta, comentarios, álbum y descarga .zip.
- [x] Foto de perfil, recordar quién eres (`?yo=levit`, cookie y almacenamiento), modo teléfono compartido.
- [x] Instalable (PWA) y sin internet: `manifest.webmanifest`, `sw.js`, cola de cambios (Outbox).
- [x] Conectada a Supabase (proyecto de Saul): datos compartidos en vivo, fotos en Storage, chat, votos secretos con `conteos`, entrada con llave personal (`?k=`) o código del grupo, cola sin internet.
- [x] Avisos al teléfono: Service Worker y suscripción listos; la app llama a la función `notificar`.
- [ ] Pendiente de Saul: CORS en las respuestas de `notificar`, función `modo_compartido`, avisos programados (reserva, actividades).
- [ ] Publicar en Netlify desde `main`.
- [ ] Migrar los datos compartidos a Supabase y publicar en Netlify desde `main`.

## Archivos
- `Los-12-Apostofres.html`: la app.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: instalación y modo sin internet.
- `netlify.toml`: publica la app como página principal.
- `PLAN.md`: plan completo.

## Guía interactiva
- `guia.html` (en Netlify: `/guia`): guía para los usuarios con pasos de instalación por teléfono, programa por día, votación y ruleta de ejemplo, Feed, calculadora de puntos, reglamento, un juego y preguntas frecuentes. La app la enlaza desde Hoy.

## Video explicativo
- `video.html` (en Netlify: `/` y `/video`): video animado de 2 minutos con música, efectos, voz del teléfono y subtítulos. Al terminar lleva a la guía o a la app.
- El link principal muestra el video. Quien trae su enlace personal (`?k=`) o ya usa la app va directo a la app. Para ver el video otra vez: `/video?video=1`.
