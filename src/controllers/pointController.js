const pointService = require('../services/pointService');

// POST /batida
async function baterPonto(req, res) {
  try {
    const userId = req.user.id; // do token JWT
    const ponto = await pointService.registrarPonto(userId);
    res.status(201).json({ message: `Ponto de ${ponto.acao} registrado`, ponto });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao bater ponto' });
  }
}

// GET /historico
async function historicoPonto(req, res) {
  try {
    const userId = req.user.id;
    const historico = await pointService.getHistorico(userId);
    res.status(200).json(historico);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar histórico' });
  }
}

// GET /ultimo
async function ultimoPonto(req, res) {
  try {
    const userId = req.user.id;
    const ultimo = await pointService.getUltimoPonto(userId);
    res.status(200).json(ultimo || {});
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar último ponto' });
  }
}

module.exports = {
  baterPonto,
  historicoPonto,
  ultimoPonto,
};
