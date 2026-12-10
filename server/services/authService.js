const { USUARIO, CONTRASENA } = require('../config/credenciales');

/**
 * Valida las credenciales del login.
 * @returns {{ ok: boolean, status: number, mensaje: string }}
 */
function validarCredenciales(usuario, contrasena) {
  if (!usuario || !contrasena) {
    return { ok: false, status: 400, mensaje: 'Debe ingresar usuario y contraseña' };
  }
  if (usuario === USUARIO && contrasena === CONTRASENA) {
    return { ok: true, status: 200, mensaje: 'Bienvenido' };
  }
  return { ok: false, status: 401, mensaje: 'Usuario o contraseña incorrectos' };
}

module.exports = { validarCredenciales };
