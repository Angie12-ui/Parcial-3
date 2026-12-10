const eventos = require('../data/eventos');

const MAX_BOLETAS_POR_CEDULA = 3;
const METODOS_PAGO = ['Tarjeta débito', 'Tarjeta de crédito', 'Punto de venta físico'];

// Almacenamiento en memoria (para el alcance del caso de estudio).
let compras = [];

function boletasCompradasPor(cedula) {
  return compras
    .filter((c) => c.cedula === cedula)
    .reduce((total, c) => total + c.cantidad, 0);
}

function registrarCompra({ nombre, apellido, cedula, eventoId, cantidad, metodoPago }) {
  const errores = [];
  const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+$/;

  if (!nombre || !soloLetras.test(nombre.trim())) errores.push('Primer nombre inválido (solo letras, una palabra)');
  if (!apellido || !soloLetras.test(apellido.trim())) errores.push('Primer apellido inválido (solo letras, una palabra)');
  if (!cedula || !/^\d{6,10}$/.test(String(cedula))) errores.push('La cédula debe tener entre 6 y 10 dígitos');

  const evento = eventos.find((e) => e.id === eventoId);
  if (!evento) errores.push('Debe seleccionar un evento válido');

  const cant = Number(cantidad);
  if (!Number.isInteger(cant) || cant < 1 || cant > MAX_BOLETAS_POR_CEDULA) {
    errores.push(`La cantidad debe estar entre 1 y ${MAX_BOLETAS_POR_CEDULA}`);
  }

  if (!METODOS_PAGO.includes(metodoPago)) errores.push('Debe seleccionar un método de pago válido');

  if (errores.length) return { ok: false, status: 400, errores };

  const yaCompradas = boletasCompradasPor(String(cedula));
  if (yaCompradas + cant > MAX_BOLETAS_POR_CEDULA) {
    const disponibles = MAX_BOLETAS_POR_CEDULA - yaCompradas;
    return {
      ok: false,
      status: 409,
      errores: [
        `La cédula ${cedula} ya tiene ${yaCompradas} boleta(s). Solo puede comprar ${disponibles} más (máximo ${MAX_BOLETAS_POR_CEDULA}).`,
      ],
    };
  }

  const compra = {
    id: compras.length + 1,
    nombre: nombre.trim(),
    apellido: apellido.trim(),
    cedula: String(cedula),
    evento: evento.nombre,
    fechaEvento: evento.fecha,
    cantidad: cant,
    total: cant * evento.precio,
    metodoPago,
    fechaCompra: new Date().toISOString(),
  };
  compras.push(compra);
  return { ok: true, status: 201, compra };
}

function listarCompras() {
  return compras;
}

function reiniciar() {
  compras = [];
}

module.exports = {
  registrarCompra,
  listarCompras,
  boletasCompradasPor,
  reiniciar,
  MAX_BOLETAS_POR_CEDULA,
  METODOS_PAGO,
};
