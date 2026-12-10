const express = require('express');
const eventos = require('../data/eventos');
const comprasService = require('../services/comprasService');

const router = express.Router();

// GET /api/eventos -> lista de conciertos para el carrusel y el formulario
router.get('/eventos', (req, res) => res.json(eventos));

// GET /api/metodos-pago
router.get('/metodos-pago', (req, res) => res.json(comprasService.METODOS_PAGO));

// GET /api/cedula/:cedula -> cuántas boletas lleva esa cédula
router.get('/cedula/:cedula', (req, res) => {
  const compradas = comprasService.boletasCompradasPor(req.params.cedula);
  res.json({
    cedula: req.params.cedula,
    compradas,
    disponibles: comprasService.MAX_BOLETAS_POR_CEDULA - compradas,
  });
});

// POST /api/compras -> registra una compra
router.post('/compras', (req, res) => {
  const resultado = comprasService.registrarCompra(req.body || {});
  if (!resultado.ok) return res.status(resultado.status).json({ ok: false, errores: resultado.errores });
  res.status(201).json({ ok: true, compra: resultado.compra });
});

// GET /api/compras -> historial de compras
router.get('/compras', (req, res) => res.json(comprasService.listarCompras()));

module.exports = router;
