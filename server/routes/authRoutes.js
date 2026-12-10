const express = require('express');
const { validarCredenciales } = require('../services/authService');

const router = express.Router();

// POST /api/login  { usuario, contrasena }
router.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body || {};
  const resultado = validarCredenciales(usuario, contrasena);
  res.status(resultado.status).json({ ok: resultado.ok, mensaje: resultado.mensaje });
});

module.exports = router;
