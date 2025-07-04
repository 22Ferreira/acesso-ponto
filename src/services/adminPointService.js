const pontos = require('../models/pointModel'); 
const { users } = require('../database/index'); 


function listarPontosFuncionario(userId) {
  return pontos.filter(ponto => ponto.userId === userId);
}

function buscarPorDataHora(dataBuscada) {
  return pontos.find(ponto => new Date(ponto.timestamp).getTime() === dataBuscada.getTime());
}


function criarBatidaManual({ userId, acao, timestamp }) {
  const novaBatida = {
    id: Date.now(),
    userId,
    acao,
    timestamp: timestamp.toISOString(),
  };

  pontos.push(novaBatida);
  return novaBatida;
}


function listarTodos() {
  // Apenas retorna todos os registros do array
  return pontos;
}


// Atualizar
function atualizarBatida(id, novaAcao, novoTimestamp) {
  const ponto = pontos.find(p => p.id === id);
  if (!ponto) return null;

  ponto.acao = novaAcao;
  if (novoTimestamp) {
    ponto.timestamp = new Date(novoTimestamp).toISOString();
  }
  return ponto;
}

// Deletar
function deletarBatida(id) {
  const index = pontos.findIndex(p => p.id === id);
  if (index === -1) return false;

  pontos.splice(index, 1);
  return true;
}


function listarHorasTrabalhadas() {
  const horasPorFuncionario = {};

  pontos
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .forEach(ponto => {
      const { userId, acao, timestamp } = ponto;

      if (!horasPorFuncionario[userId]) {
        horasPorFuncionario[userId] = { totalSegundos: 0, ultimaEntrada: null };
      }

      if (acao === 'entrada') {
        horasPorFuncionario[userId].ultimaEntrada = new Date(timestamp);
      } else if (acao === 'saida' && horasPorFuncionario[userId].ultimaEntrada) {
        const entrada = horasPorFuncionario[userId].ultimaEntrada;
        const saida = new Date(timestamp);
        const segundos = (saida - entrada) / 1000;
        horasPorFuncionario[userId].totalSegundos += segundos;
        horasPorFuncionario[userId].ultimaEntrada = null;
      }
    });

  return Object.entries(horasPorFuncionario).map(([userId, data]) => {
    const user = users.find(u => u.id == userId);
    const totalMinutos = Math.floor(data.totalSegundos / 60);
    const horas = String(Math.floor(totalMinutos / 60)).padStart(2, '0');
    const minutos = String(totalMinutos % 60).padStart(2, '0');

    return {
      userId: Number(userId),
      nome: user ? user.username : 'Desconhecido',
      horas: `${horas}:${minutos}`
    };
  });
}



function listarHorasAtivosNoMes(ano, mes) {
  const pontosFiltrados = pontos.filter(ponto => {
    const data = new Date(ponto.timestamp);
    return data.getUTCFullYear() === ano && data.getUTCMonth() === mes;
  });

  const usuariosAtivos = users.filter(u => u.ativo !== false); // pode ser `u.ativo === true` se preferir
  const idsAtivos = usuariosAtivos.map(u => u.id);

  const horasPorFuncionario = {};

  pontosFiltrados
    .filter(ponto => idsAtivos.includes(ponto.userId))
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .forEach(ponto => {
      const { userId, acao, timestamp } = ponto;

      if (!horasPorFuncionario[userId]) {
        horasPorFuncionario[userId] = { totalSegundos: 0, ultimaEntrada: null };
      }

      if (acao === 'entrada') {
        horasPorFuncionario[userId].ultimaEntrada = new Date(timestamp);
      } else if (acao === 'saida' && horasPorFuncionario[userId].ultimaEntrada) {
        const entrada = horasPorFuncionario[userId].ultimaEntrada;
        const saida = new Date(timestamp);
        const segundos = (saida - entrada) / 1000;
        horasPorFuncionario[userId].totalSegundos += segundos;
        horasPorFuncionario[userId].ultimaEntrada = null;
      }
    });

  return Object.entries(horasPorFuncionario).map(([userId, data]) => {
    const user = users.find(u => u.id == userId);
    const totalMinutos = Math.floor(data.totalSegundos / 60);
    const horas = String(Math.floor(totalMinutos / 60)).padStart(2, '0');
    const minutos = String(totalMinutos % 60).padStart(2, '0');

    return {
      userId: Number(userId),
      nome: user ? user.username : 'Desconhecido',
      horas: `${horas}:${minutos}`
    };
  });

}


        


module.exports = {
  listarPontosFuncionario,
  buscarPorDataHora,
  criarBatidaManual,
  listarTodos,
  atualizarBatida,
  deletarBatida,
  listarHorasTrabalhadas,
  listarHorasAtivosNoMes,
  
};
