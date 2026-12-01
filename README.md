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
- [ ] Chat entre los 12 (Supabase Realtime).
- [ ] Notificaciones push y recordatorio de reserva cada mañana.
- [ ] Migrar los datos compartidos a Supabase y publicar en Netlify desde `main`.

## Archivos
- `Los-12-Apostofres.html`: la app.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`: instalación y modo sin internet.
- `netlify.toml`: publica la app como página principal.
- `PLAN.md`: plan completo.
