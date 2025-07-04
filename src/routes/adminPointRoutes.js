const express = require('express');
const router = express.Router();
const adminPointController=require('../controllers/adminPointController');
const authMiddleware = require('../middlewares/authMiddleware');
const onlyAdmin = require('../middlewares/onlyAdmin');

// Protege todas as rotas com autenticação e verificação de admin

// ✅ Listar todos os pontos (de todos os funcionários)
router.get('/', adminPointController.listarTodos);
// ✅ Listar pontos de um funcionário específico
router.get('/funcionario/:userId',authMiddleware,onlyAdmin,adminPointController.listarPorFuncionario);
// ✅ Buscar ponto por data e hora (query params ?data=2025-06-27T08:00:00)
router.get('/buscar', adminPointController.buscarPorDataHora);
// ✅ Criar uma nova batida de ponto (entrada ou saída manual)
router.post('/', adminPointController.criarBatida);
// ✅ Atualizar uma batida de ponto
router.put('/:id', adminPointController.atualizarBatida);
// ✅ Deletar uma batida de ponto
router.delete('/:id', adminPointController.deletarBatida);
// ✅ Calcular horas trabalhadas por todos os funcionários
router.get('/horas-trabalhadas', adminPointController.listarHorasTrabalhadas);
// ✅ Calcular horas trabalhadas no mês apenas dos usuários ativos
// Query: ?ano=2025&mes=5 (mes 0 a 11 → junho = 5)
router.get('/horas-mes-ativos', adminPointController.listarHorasAtivosNoMes);
// ROTA: Relatório de horas no mês (somente de funcionários ATIVOS)
//router.get('/relatomes', adminPointController.listarHorasAtivosNoMes);

module.exports = router;

