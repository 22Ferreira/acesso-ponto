const express = require('express');
const authMiddleware = require('../middlewares/authMiddleware');
const pointController = require('../controllers/pointController');

const router = express.Router();

router.post('/batida', authMiddleware, pointController.baterPonto);
router.get('/historico', authMiddleware, pointController.historicoPonto);
router.get('/ultimo', authMiddleware, pointController.ultimoPonto);

module.exports = router;
