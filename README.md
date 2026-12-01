# Resort — rama Pruebas (integración)

Aquí se **unen y prueban** los trabajos de las ramas `Levit` y `Saul` antes de pasar a `main`.

## Flujo
1. `git merge Levit` y `git merge Saul` en esta rama.
2. Resolver conflictos y probar `Los-12-Apostofres.html`.
3. Si todo funciona, subir a `main`. **`main` solo recibe trabajo listo y probado.**

## Estado
- Base: copia de `main`.

## Estado
- Contiene todo lo de `Levit` (app completa conectada a Supabase), listo para probar en los teléfonos.
- Para publicar una vista de prueba en Netlify: conectar esta rama como "branch deploy". Cuando todo funcione, se pasa a `main`.
- Las llaves personales y el código del grupo no están en el repositorio.
