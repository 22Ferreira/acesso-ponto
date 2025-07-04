const jwt = require('jsonwebtoken');
const { users } = require('../database/index');
const bcrypt = require('bcrypt');

const JWT_SECRET = process.env.JWT_SECRET;

async function login(req, res) {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ error: 'Usuário não encontrado' });
  }

  const senhaCorreta = await bcrypt.compare(password, user.password);
  if (!senhaCorreta) {
    return res.status(401).json({ error: 'Senha incorreta' });
  }

  // ✅ Aqui está a correção: inclui role no payload do token
  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });


  res.json({
    msg: 'Login bem-sucedido',
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
    token,
  });
}

module.exports = {
  login,
};
