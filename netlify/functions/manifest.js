// Devuelve el manifiesto de la app con el enlace personal de quien la instala.
// Así, al agregarla a la pantalla de inicio, la app sabe quién es (también en iPhone).
exports.handler = async (event) => {
  const k = ((event.queryStringParameters || {}).k || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  const start = '/Los-12-Apostofres.html' + (k ? '?k=' + k : '');
  const body = {
    name: 'Los 12 Apostofres',
    short_name: 'Apostofres',
    description: 'El resort de los 12: programa, votaciones, retos y fotos.',
    start_url: start,
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F5F7FA',
    theme_color: '#F5F7FA',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
  return {
    statusCode: 200,
    headers: { 'content-type': 'application/manifest+json', 'cache-control': 'no-store' },
    body: JSON.stringify(body)
  };
};
