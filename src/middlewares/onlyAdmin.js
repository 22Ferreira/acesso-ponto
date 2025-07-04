function onlyAdmin(req, res, next) {
  console.log('🔍 Conteúdo de req.user no onlyAdmin:', req.user);

  if (!req.user || req.user.role !== 'admin') {
    console.log('❌ Acesso negado. Usuário não é admin ou não autenticado.');
    return res.status(403).json({ error: 'Acesso restrito a administradores' });
  }

  console.log('✅ Usuário é admin. Acesso liberado.');
  next();
}

module.exports = onlyAdmin;
