const path = require('path');
const express = require('express');
const authRoutes = require('./routes/authRoutes');
const comprasRoutes = require('./routes/comprasRoutes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api', authRoutes);
app.use('/api', comprasRoutes);

// Se exporta sin "listen" para poder probarla con Supertest.
module.exports = app;
