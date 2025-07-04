
const pontos = require('../models/pointModel');

// Registrar ponto (entrada/saída alternada)
async function registrarPonto(userId) {
  const ultimo = pontos.filter(p => p.userId === userId).slice(-1)[0];
  const acao = ultimo?.acao === 'entrada' ? 'saida' : 'entrada';
  const ponto = { id: Date.now(), userId, acao, timestamp: new Date() };
  pontos.push(ponto);
  return ponto;
}

// Retorna o histórico de pontos do usuário
async function getHistorico(userId) {
  return pontos.filter(p => p.userId === userId);
}

// Retorna o último ponto do usuário
async function getUltimoPonto(userId) {
  const historico = pontos.filter(p => p.userId === userId);
  return historico.length ? historico[historico.length - 1] : null;
}

module.exports = {
  registrarPonto,
  getHistorico,
  getUltimoPonto,
};
