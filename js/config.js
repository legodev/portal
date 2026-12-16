// En local (XAMPP) el backend vive en /portal-backend; en producción, en Render.
// Reemplazar la URL de abajo por la de tu servicio de Render (sin barra final).
window.PORTAL_CONFIG = {
  BACKEND_URL: ['localhost', '127.0.0.1'].includes(location.hostname)
    ? '/portal-backend'
    : 'https://portal-backend-s2ny.onrender.com/',
}
