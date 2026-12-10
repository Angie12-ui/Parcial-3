// Lógica de la ventana de Login (capa de presentación).
// La validación real de credenciales la hace el servidor Node en POST /api/login.

const Login = {
  redirigir(url) {
    window.location.href = url;
  },

  mostrarMensaje(texto, tipo) {
    const p = document.getElementById('mensajeLogin');
    p.textContent = texto;
    p.className = `mensaje ${tipo}`;
  },

  async enviar(evento) {
    evento.preventDefault();
    const usuario = document.getElementById('usuario').value.trim();
    const contrasena = document.getElementById('contrasena').value;

    if (!usuario || !contrasena) {
      Login.mostrarMensaje('Debe ingresar usuario y contraseña', 'error');
      return false;
    }

    try {
      const resp = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contrasena }),
      });
      const datos = await resp.json();

      if (resp.ok && datos.ok) {
        sessionStorage.setItem('sesionActiva', 'true');
        sessionStorage.setItem('usuario', usuario);
        Login.mostrarMensaje('Acceso correcto. Cargando...', 'exito');
        // Se despliega automáticamente la segunda ventana
        Login.redirigir('app.html');
        return true;
      }
      Login.mostrarMensaje(datos.mensaje || 'Usuario o contraseña incorrectos', 'error');
      return false;
    } catch (err) {
      Login.mostrarMensaje('No se pudo conectar con el servidor', 'error');
      return false;
    }
  },

  iniciar() {
    const form = document.getElementById('formLogin');
    if (form) form.addEventListener('submit', Login.enviar);
  },
};

Login.iniciar();

// Permite importar el módulo desde las pruebas automáticas (Jest)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Login;
}
