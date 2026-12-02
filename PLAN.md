# Plan: Los 12 Apostofres (app tipo Instagram del viaje)

Viaje: Puerto Plata, vie 18 – dom 20 de diciembre de 2026. Todo se trabaja en `Levit`, se junta en `Pruebas` y solo lo probado pasa a `main` (Netlify publica `main`).

## 1. Qué es la app
Barra de abajo (5 botones): **Hoy · Votar · Feed (centro) · Retos · Impostor**.
- **Votar** incluye la ruleta (se abre desde ahí) y la lista de decisiones.
- **Feed**: historias (2 h), publicaciones, me gusta y comentarios, cámara propia, álbum final.
- Chat entre los 12 y notificaciones.
- Diseño "Limpio", solo tema claro.

## 2. Reglas decididas
**Puntos:** participé +1 · paso −1 · se saltó actividad aprobada −2 · snack +1 (máx. 4/día) · reto cumplido +10 / rajado −5 · multa −5 (los 5 ceros incluidos).
**Votaciones:**
- Todo lo que se decide, se vota; lo que no se pueda votar, ruleta. Lo que decide la mayoría, todos lo hacen.
- Quien propone elige si es **visible** (se ve quién votó qué) o **secreta** (solo conteos). Si alguien no está de acuerdo, se abre antes una votación sobre eso.
- Devocional y prédica (sábado 9:00): opcionales. Se vota si se hacen, quién predica (o ruleta) y el límite de tiempo. No es fijo Jesús David.
- Todas las votaciones quedan en una lista con la decisión y el conteo de votos.
- Las opciones nuevas que alguien agregue se guardan y todos pueden volver a proponerlas. Las listas de opciones son desplegables.
**Feed:**
- Fotos solo tomadas en el momento, con cámara propia (sin galería).
- Máximo **10 publicaciones** por persona en los 3 días y **15 historias** por persona por día (aparte de las publicaciones).
- Quien llega a 10 puede borrar una para subir otra. Al borrar elige: quitarla del todo, o quitarla del feed pero dejarla en el álbum final. Solo el dueño borra lo suyo; Levit puede borrar cualquier cosa.
- Se puede dar me gusta y comentar publicaciones e historias.
- Las votaciones que alguien proponga (y sus resultados) también salen en el Feed, y avisan a todos.
- Invitaciones ("voy a estar en el buffet"): salen en el Feed, avisan a todos, y los demás pueden comentar y decir que van o que no pueden.
- Cada foto lleva la actividad del programa ("Piscina", "Cena").
- Al terminar el viaje, el Feed pasa a modo álbum y todos pueden ver y descargar todo (lo que cada dueño dejó visible).
**Acceso:** código del grupo + enlace personal con llave por persona (da acceso e identidad).

## 3. Fases (en este orden)
| Fase | Qué | Quién |
|---|---|---|
| 1 | **La app completa, sin Supabase** (modo local, con la capa de datos lista para cambiarla, instalable y con modo sin internet y teléfono compartido): nueva barra, Votar con la ruleta adentro, reglas de votación, lista de decisiones y aprendizaje, listas desplegables y opciones guardadas, devocional y prédica por votación, foto de perfil, recordar quién eres, cámara, Feed, historias, me gusta y comentarios, álbum. | Claude en `Levit` |
| 2 | **Guía de Saul v2**: todo lo de Supabase con prompts para su Claude (con "Saul el Terco" escondido). Al terminar, Saul le manda a Levit su paquete y le dice lo que le toca. | Claude (escribe la guía) → Saul |
| 3 | **Conectar Supabase** con lo que entregue Saul, y subir a `Pruebas`. Solo cuando Saul haya terminado. | Claude |
| 4 | **Pruebas** en los teléfonos de Levit y Saul. Arreglos. | Levit, Saul, Claude |
| 5 | Pasar a `main` y publicar en **Netlify** (Levit). Mandar a cada quien su enlace personal. | Levit |
| 6 | Después del viaje: abrir el álbum, descargas y limpieza. | Todos |

## 3b. Modos para poca o ninguna conexión (nuevo)
Allá puede haber poco internet, así que la app se construye pensando en eso desde la fase 1.

**Sin internet (se actualiza al volver):**
- Se instala como app (PWA): después de abrirla una vez con internet, abre sin conexión.
- Todo lo que se haga sin internet se guarda en el teléfono (votos, asistencia, retos, comentarios, fotos ya reducidas) y se sube solo cuando vuelva la conexión.
- Un aviso arriba muestra "Sin conexión · N cosas por subir".
- Los datos se guardan como eventos con identificador propio y hora, para que al subirlos de varios teléfonos no se pisen. Los puntos se calculan sumando eventos.
- Si hay choque (por ejemplo un voto repetido), manda el más reciente. Los límites (10 publicaciones, 15 historias) los revisa el servidor al subir.
- Una historia subida tarde se cuenta con la hora en que se tomó: si ya pasaron 2 horas, pasa al álbum en vez de aparecer como historia.
- Lo que sí necesita internet: chat en vivo, avisos al teléfono y ver lo que suben los demás.

**Un solo teléfono (si hace falta):**
- Interruptor "Teléfono compartido". En ese modo la app pregunta quién eres antes de cada acción (votar, marcar asistencia, dar me gusta) y vuelve a la pantalla de elegir al terminar.
- Votaciones secretas pasando el teléfono: cada quien vota y la pantalla se tapa antes de pasarlo.
- Impostor: cada quien toca su nombre, ve su palabra en privado y pasa el teléfono.
- Todo lo hecho así queda marcado por persona y se sube junto con el resto cuando haya internet.

**Para Saul (Supabase):** identificadores creados por la app (no por el servidor), subidas repetibles sin duplicar, hora de captura de cada foto y reglas de límite al subir.

## 4. Lo que le toca a Saul (Supabase)
1. Crear el proyecto gratis y guardar la dirección y la clave pública.
2. Tablas: perfiles (con llave personal), decisiones y votos, publicaciones, historias, me gusta, comentarios, mensajes del chat, notificaciones y dispositivos, opciones guardadas, reservas y puntos.
3. Reglas de seguridad: solo quien tenga llave entra; solo el dueño borra lo suyo; las votaciones secretas no revelan quién votó.
4. Almacenamiento: fotos de perfil, historias y publicaciones, con tamaño bajo (la app las reduce antes de subirlas).
5. Tiempo real para feed, chat y votaciones.
6. Función programada que borra las historias a las 2 horas (el archivo y el registro).
7. Avisos al teléfono (Web Push) y recordatorios programados (reserva cada mañana, desayuno, etc.).
8. Aviso semanal para que el proyecto gratis no se pause.
9. Entregar a Levit: dirección del proyecto, clave pública, clave pública de avisos y la lista de enlaces personales.

## 5. Lo que le toca a Levit
- Elegir el nombre del sitio en Netlify y conectarlo a la rama `main`.
- Poner en Netlify la dirección y la clave que entregue Saul.
- Mandar a cada uno su enlace personal y el código del grupo por WhatsApp.
- Pedirle a cada quien que abra su enlace, lo agregue a la pantalla de inicio y active los avisos.

## 6. Notificaciones previstas
**Feed:** me gusta; comentario en tu publicación; respuesta a tu comentario; mención; historia nueva; tu historia está por vencer (a los 90 min); te etiquetaron en una foto; el álbum está abierto.
**Invitaciones:** alguien te invita; alguien dijo que va a tu invitación; comentaron tu invitación.
**Votar:** votación nueva; te falta votar; resultado; empate → ruleta; votación previa sobre visibilidad.
**Programa:** 10 minutos antes de cada actividad; desayuno 8:00; "Actividad por determinar" del viernes; cuenta regresiva antes del viaje.
**Reserva:** primera pregunta el viernes y cada mañana; se reservó, y dónde.
**Puntos y juegos:** ganaste o perdiste puntos; multa; reto nuevo para ti; cambió el primer lugar; resumen de la noche; ronda del Impostor lista.
**Otros:** mensaje del chat y menciones; turno de buenos días (Trini y Dionelys); foto grupal y vlog del día pendientes; anuncio de Levit.
Cada quien puede silenciar por tipo.

## 7. Aprender de las decisiones (sin IA)
Cada votación cerrada guarda tema, opciones, ganadora y conteos. Con eso:
- Las sugerencias salen ordenadas por lo que más ha ganado.
- Se recuerdan las opciones nuevas.
- Al abrir una votación parecida, aparece "la última vez ganó X".
- Un resumen del grupo ("lo que más gana", horarios favoritos).
La ruleta no se inclina: sigue siendo pareja.

## 8. Enlace personal para recordar quién eres
Cada persona recibe un enlace con su llave. Al abrirlo, la app sabe quién es y la guarda. El manifiesto de la app incluye esa llave, así que al agregarla a la pantalla de inicio sigue sabiendo quién es, también en iPhone. Si algo falla, la app pregunta una sola vez.

## 9. Cámara sin galería (lo que se puede hacer)
- Cámara propia dentro de la app, sin selector de archivos.
- Cada foto lleva fecha, hora y actividad en una marca pequeña.
- La subida pide un permiso de un solo uso que solo existe mientras la cámara está abierta.
- Aun así, alguien podría fotografiar una pantalla; no se puede evitar del todo.

## 10. Comentarios estilo Instagram
- Debajo de la foto: corazón, comentario, enviar; "N me gusta"; nombre en negrita y descripción; "Ver los N comentarios" con los dos últimos.
- Al tocar, sube una hoja desde abajo con el título "Comentarios", cada comentario con avatar, nombre, texto, hora, corazón y "Responder", y un campo fijo abajo con tu foto y "Añade un comentario…".
- En historias, el campo de respuesta va en la parte baja de la pantalla.

## 11. Pendiente de confirmar
- El máximo de 15 historias lo tomo como 15 por persona y por día.
- Quién puede ver quién vio una historia.

## 12. Estado de la fase 3 (conexión a Supabase)
- Hecho: datos compartidos con Realtime, fotos, chat, votos secretos, entrada por llave o código, cola sin internet, Service Worker y suscripción de avisos.
- La app guarda solo datos públicos (dirección del proyecto, clave anon y VAPID pública). Las llaves personales y el código del grupo no están en el repositorio.
- Pendiente de Saul: cabeceras CORS en `notificar`, función `modo_compartido`, avisos programados extra.
