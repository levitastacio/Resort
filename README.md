# Los 12 Apostofres

App web del viaje de los 12 a Puerto Plata (viernes 18 al domingo 20 de diciembre de 2026): programa, votaciones, ruleta, retos con puntos, feed con fotos e historias, chat, invitaciones y avisos al teléfono.

Es una sola página (`Los-12-Apostofres.html`) con Supabase detrás. Esta rama (`main`) es la que se publica en Netlify. **Solo recibe trabajo ya probado.**

## Cómo se publica (Netlify)
1. Netlify → Add new site → Import from Git → este repositorio → rama `main`.
2. Sin comando de build. Directorio a publicar: `.` (ya lo dice `netlify.toml`).
3. La página principal es la app (`netlify.toml` la sirve en `/`). La carpeta `netlify/functions` trae la función que genera el manifiesto personal.
4. No hay que configurar claves: la dirección del proyecto y la clave pública `anon` ya van en el HTML (son públicas y están protegidas por las reglas de Supabase).

## Qué ve cada quien
- El link principal (`https://los12apostofres.netlify.app/`) muestra el **video explicativo**, y al terminar lleva a la **guía** (`/guia`) o a la app.
- Quien trae su enlace personal (`?k=`), o ya entró a la app en ese teléfono, va **directo a la app**.
- Para ver el video otra vez: `/video?video=1`.

## Cómo entra cada persona
Cada una recibe por privado su enlace personal: `https://TU-SITIO.netlify.app/?k=SU_LLAVE`. Al abrirlo, la app sabe quién es. Si pierde el enlace, usa el código del grupo y escoge su nombre. Luego se agrega a la pantalla de inicio y activa los avisos (en iPhone los avisos solo llegan así).
**Las llaves personales y el código del grupo no están en este repositorio y no deben ponerse aquí.**

## Archivos
- `Los-12-Apostofres.html`: la app.
- `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`: instalación, modo sin internet y avisos.
- `netlify.toml`, `netlify/functions/manifest.js`: publicación y manifiesto personal.
- `video.html`: video explicativo (página principal del sitio).
- `guia.html`: guía interactiva (`/guia`).
- `PLAN.md`: plan y reglas del proyecto.

## Ramas
- `Levit`: trabajo de Levit y de Claude.
- `Saul`: guía de tareas para Saul (Supabase y contenido).
- `Pruebas`: unión de las ramas antes de pasar a `main`.
