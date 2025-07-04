const adminPointService = require('../services/adminPointService');

function listarPorFuncionario(req, res) {
  try {
    const userId = Number(req.params.userId);
    const pontos = adminPointService.listarPontosFuncionario(userId);
    res.status(200).json(pontos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar pontos do funcionário' });
  }
}

function buscarPorDataHora(req, res) {
  try {
    const dataParam = req.query.data;
    if (!dataParam) {
      return res.status(400).json({ error: 'Parâmetro "data" é obrigatório' });
    }

    const dataBuscada = new Date(dataParam);
    if (isNaN(dataBuscada)) {
      return res.status(400).json({ error: 'Data em formato inválido. Use: YYYY-MM-DDTHH:mm:ss' });
    }

    const ponto = adminPointService.buscarPorDataHora(dataBuscada);

    if (!ponto) {
      return res.status(404).json({ message: 'Nenhuma batida encontrada para essa data/hora' });
    }

    res.status(200).json(ponto);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar ponto' });
  }
}


function criarBatida(req, res) {
  try {
    const { userId, acao, timestamp } = req.body;

    if (!userId || !acao) {
      return res.status(400).json({ error: 'Campos "userId" e "acao" são obrigatórios' });
    }

    if (acao !== 'entrada' && acao !== 'saida') {
      return res.status(400).json({ error: 'Ação deve ser "entrada" ou "saida"' });
    }

    const pontoCriado = adminPointService.criarBatidaManual({
      userId,
      acao,
      timestamp: timestamp ? new Date(timestamp) : new Date(),
    });

    res.status(201).json({
      message: 'Batida registrada com sucesso',
      ponto: pontoCriado,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao registrar batida manual' });
  }
}


function listarTodos(req, res) {
  try {
    const todosPontos = adminPointService.listarTodos();
    res.status(200).json(todosPontos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao listar os pontos' });
  }
}


// Atualizar batida
function atualizarBatida(req, res) {
  try {
    const id = Number(req.params.id);
    const { acao, timestamp } = req.body;

    if (!acao || (acao !== 'entrada' && acao !== 'saida')) {
      return res.status(400).json({ error: 'Ação deve ser "entrada" ou "saida"' });
    }

    const atualizado = adminPointService.atualizarBatida(id, acao, timestamp);
    if (!atualizado) {
      return res.status(404).json({ error: 'Batida não encontrada' });
    }

    res.status(200).json({
      message: 'Batida atualizada com sucesso',
      ponto: atualizado
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao atualizar batida' });
  }
}

// Deletar batida
function deletarBatida(req, res) {
  try {
    const id = Number(req.params.id);
    const removido = adminPointService.deletarBatida(id);

    if (!removido) {
      return res.status(404).json({ error: 'Batida não encontrada' });
    }

    res.status(200).json({ message: 'Batida deletada com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao deletar batida' });
  }
}

function listarHorasTrabalhadas(req, res) {
  try {
    const resultado = adminPointService.listarHorasTrabalhadas();
    res.json(resultado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao calcular horas trabalhadas' });
  }
}

function listarHorasAtivosNoMes(req, res) {
  try {
    const ano = parseInt(req.query.ano);
    const mes = parseInt(req.query.mes); // 0 a 11

    if (isNaN(ano) || isNaN(mes)) {
      return res.status(400).json({ error: 'Parâmetros "ano" e "mes" são obrigatórios e numéricos' });
    }

    const resultado = adminPointService.listarHorasAtivosNoMes(ano, mes);
    res.json(resultado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao calcular horas no mês de usuários ativos' });
  }
}



module.exports = {
  listarPorFuncionario,
  buscarPorDataHora,
  criarBatida,
  listarTodos,
  atualizarBatida,
  deletarBatida,
  listarHorasTrabalhadas,
  listarHorasAtivosNoMes
  // outras funções...
};
