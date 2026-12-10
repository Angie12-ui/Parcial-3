/**
 * @jest-environment jsdom
 */
// Prueba automática del LOGIN a nivel de INTERFAZ (simula el navegador con jsdom)
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

function respuestaFalsa(status, cuerpo) {
  return Promise.resolve({ ok: status >= 200 && status < 300, status, json: () => Promise.resolve(cuerpo) });
}

describe('Ventana de Login (interfaz)', () => {
  let Login;

  beforeEach(() => {
    document.documentElement.innerHTML = html;
    sessionStorage.clear();
    jest.resetModules();
    Login = require('../public/js/login.js');
    jest.spyOn(Login, 'redirigir').mockImplementation(() => {});
  });

  afterEach(() => jest.restoreAllMocks());

  const enviar = () => Login.enviar({ preventDefault: () => {} });

  test('la página tiene los campos Usuario, Contraseña y el botón Ingresar', () => {
    expect(document.getElementById('usuario')).not.toBeNull();
    expect(document.getElementById('contrasena').type).toBe('password');
    expect(document.getElementById('btnIngresar')).not.toBeNull();
  });

  test('con datos correctos despliega automáticamente la segunda ventana', async () => {
    global.fetch = jest.fn(() => respuestaFalsa(200, { ok: true, mensaje: 'Bienvenido' }));
    document.getElementById('usuario').value = 'Operario';
    document.getElementById('contrasena').value = 'Caliventas';

    const resultado = await enviar();

    expect(resultado).toBe(true);
    expect(global.fetch).toHaveBeenCalledWith('/api/login', expect.objectContaining({ method: 'POST' }));
    expect(sessionStorage.getItem('sesionActiva')).toBe('true');
    expect(Login.redirigir).toHaveBeenCalledWith('app.html');
  });

  test('con datos incorrectos muestra error y NO redirige', async () => {
    global.fetch = jest.fn(() => respuestaFalsa(401, { ok: false, mensaje: 'Usuario o contraseña incorrectos' }));
    document.getElementById('usuario').value = 'Operario';
    document.getElementById('contrasena').value = 'mala';

    const resultado = await enviar();

    expect(resultado).toBe(false);
    expect(document.getElementById('mensajeLogin').textContent).toMatch(/incorrectos/);
    expect(Login.redirigir).not.toHaveBeenCalled();
  });

  test('con campos vacíos no llama al servidor', async () => {
    global.fetch = jest.fn();
    const resultado = await enviar();

    expect(resultado).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
    expect(document.getElementById('mensajeLogin').textContent).toMatch(/Debe ingresar/);
  });
});
