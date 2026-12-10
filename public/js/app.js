// Lógica de la segunda ventana: pestañas, carrusel, formulario de compra y cierre de sesión.

// ---------- Protección de la ventana: si no hay sesión vuelve al login ----------
if (sessionStorage.getItem('sesionActiva') !== 'true') {
  window.location.href = 'index.html';
}

const MAX_BOLETAS = 3;
let eventos = [];

const $ = (id) => document.getElementById(id);
const formatoCOP = (v) => v.toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

// ---------- PESTAÑAS ----------
document.querySelectorAll('.pestana[data-panel]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pestana').forEach((b) => b.classList.remove('activa'));
    document.querySelectorAll('.panel').forEach((p) => p.classList.remove('activo'));
    btn.classList.add('activa');
    $(btn.dataset.panel).classList.add('activo');
  });
});

// Pestaña 3: Cerrar sesión -> vuelve al login
$('tabCerrar').addEventListener('click', () => {
  sessionStorage.clear();
  window.location.href = 'index.html';
});

// ---------- CARRUSEL ----------
let indice = 0;
let temporizador;

function pintarCarrusel() {
  const pista = $('carruselPista');
  const puntos = $('carruselPuntos');
  pista.innerHTML = eventos
    .map(
      (e) => `
      <article class="diapositiva">
        <img src="${e.imagen}" alt="Afiche de ${e.nombre}" />
        <div class="diapositiva-info">
          <h3>${e.nombre}</h3>
          <p>📅 ${new Date(e.fecha + 'T00:00:00').toLocaleDateString('es-CO', { dateStyle: 'long' })}</p>
          <p>📍 ${e.lugar}</p>
          <p class="precio">${formatoCOP(e.precio)}</p>
        </div>
      </article>`
    )
    .join('');
  puntos.innerHTML = eventos.map((_, i) => `<button class="punto" data-i="${i}" aria-label="Ir al evento ${i + 1}"></button>`).join('');
  puntos.querySelectorAll('.punto').forEach((p) => p.addEventListener('click', () => irA(Number(p.dataset.i))));
  irA(0);
}

function irA(i) {
  indice = (i + eventos.length) % eventos.length;
  $('carruselPista').style.transform = `translateX(-${indice * 100}%)`;
  document.querySelectorAll('.punto').forEach((p, j) => p.classList.toggle('activo', j === indice));
  reiniciarAutoplay();
}

function reiniciarAutoplay() {
  clearInterval(temporizador);
  temporizador = setInterval(() => irA(indice + 1), 4000);
}

$('btnAnterior').addEventListener('click', () => irA(indice - 1));
$('btnSiguiente').addEventListener('click', () => irA(indice + 1));

// ---------- FORMULARIO DE COMPRA ----------
function mensaje(texto, tipo) {
  $('mensajeCompra').textContent = texto;
  $('mensajeCompra').className = `mensaje ${tipo}`;
}

function datosFormulario() {
  return {
    nombre: $('nombre').value.trim(),
    apellido: $('apellido').value.trim(),
    cedula: $('cedula').value.trim(),
    eventoId: $('evento').value,
    cantidad: Number($('cantidad').value),
  };
}

function validarCliente(d) {
  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+$/;
  if (!soloLetras.test(d.nombre)) return 'Ingrese un primer nombre válido (solo letras, una palabra).';
  if (!soloLetras.test(d.apellido)) return 'Ingrese un primer apellido válido (solo letras, una palabra).';
  if (!/^\d{6,10}$/.test(d.cedula)) return 'La cédula debe tener entre 6 y 10 dígitos.';
  if (!d.eventoId) return 'Seleccione un evento.';
  if (!Number.isInteger(d.cantidad) || d.cantidad < 1 || d.cantidad > MAX_BOLETAS)
    return `La cantidad debe estar entre 1 y ${MAX_BOLETAS}.`;
  return null;
}

// Paso 1: registrar datos -> habilita la lista de métodos de pago
$('btnRegistrar').addEventListener('click', async () => {
  const d = datosFormulario();
  const error = validarCliente(d);
  if (error) return mensaje(error, 'error');

  // Regla de negocio: máximo 3 boletas por cédula (se consulta al servidor)
  const resp = await fetch(`/api/cedula/${d.cedula}`);
  const info = await resp.json();
  if (d.cantidad > info.disponibles) {
    return mensaje(
      `La cédula ${d.cedula} ya tiene ${info.compradas} boleta(s). Solo puede comprar ${info.disponibles} más.`,
      'error'
    );
  }

  $('datosCliente').disabled = true;
  $('datosPago').disabled = false;
  mensaje('Datos registrados. Ahora seleccione el método de pago.', 'exito');
});

$('btnEditar').addEventListener('click', () => {
  $('datosCliente').disabled = false;
  $('datosPago').disabled = true;
  mensaje('', '');
});

// Paso 2: confirmar compra -> la información pasa al área
$('btnConfirmar').addEventListener('click', async () => {
  const metodoPago = $('metodoPago').value;
  if (!metodoPago) return mensaje('Seleccione un método de pago.', 'error');

  const resp = await fetch('/api/compras', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...datosFormulario(), metodoPago }),
  });
  const datos = await resp.json();
  if (!resp.ok) return mensaje(datos.errores.join(' '), 'error');

  const c = datos.compra;
  $('areaCompra').value =
    `===== COMPRA N.° ${c.id} =====\n` +
    `Cliente: ${c.nombre} ${c.apellido}\n` +
    `Cédula: ${c.cedula}\n` +
    `Evento: ${c.evento}\n` +
    `Fecha del evento: ${c.fechaEvento}\n` +
    `Cantidad de boletas: ${c.cantidad}\n` +
    `Total a pagar: ${formatoCOP(c.total)}\n` +
    `Método de pago: ${c.metodoPago}\n` +
    `Registrada: ${new Date(c.fechaCompra).toLocaleString('es-CO')}\n` +
    `Atendido por: ${sessionStorage.getItem('usuario') || 'Operario'}`;

  mensaje('¡Compra registrada con éxito!', 'exito');
  $('formCompra').reset();
  $('datosCliente').disabled = false;
  $('datosPago').disabled = true;
  cargarHistorial();
});

async function cargarHistorial() {
  const lista = await (await fetch('/api/compras')).json();
  $('tablaCompras').innerHTML = lista
    .map(
      (c) =>
        `<tr><td>${c.id}</td><td>${c.nombre} ${c.apellido}</td><td>${c.cedula}</td><td>${c.evento}</td><td>${c.cantidad}</td><td>${c.metodoPago}</td></tr>`
    )
    .join('');
}

// ---------- CARGA INICIAL ----------
async function iniciar() {
  eventos = await (await fetch('/api/eventos')).json();
  $('evento').innerHTML +=
    eventos.map((e) => `<option value="${e.id}">${e.nombre} — ${e.fecha}</option>`).join('');
  pintarCarrusel();
  cargarHistorial();
}

iniciar();
