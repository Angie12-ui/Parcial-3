// Credenciales definidas por el caso de estudio.
// En un sistema real irían en variables de entorno (.env) y la contraseña cifrada.
module.exports = {
  USUARIO: process.env.APP_USUARIO || 'Operario',
  CONTRASENA: process.env.APP_CONTRASENA || 'Caliventas',
};
