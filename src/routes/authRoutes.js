// src/routes/authRoutes.js
const express = require('express');
const authController = require('../controllers/authController'); // Caminho correto

const router = express.Router();

router.post('/login', authController.login); // Isso precisa apontar para uma função válida

module.exports = router;
