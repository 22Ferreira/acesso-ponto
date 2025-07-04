
require('dotenv').config();
const express = require('express');
const authRoutes = require('./routes/authRoutes');
const pointRoutes = require('./routes/pointRoutes');
const adminRoutes= require('./routes/adminPointRoutes');

const app = express();

app.use(express.json());

// Aqui você usa os routers importados corretamente
app.use('/auth', authRoutes);     // POST /auth/login
app.use('/point', pointRoutes);   // POST /point/batida etc
app.use('/admin', adminRoutes);

module.exports = app;
