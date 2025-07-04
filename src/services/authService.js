const userModel = require('../models/userModel');
const jwt = require('../utils/jwt');
const bcrypt = require('bcrypt');

async function login(username, password) {
  const user = await userModel.getUserByUsername(username);
  if (!user) throw new Error('Credenciais inválidas');

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) throw new Error('Credenciais inválidas');

  const token = jwt.generateToken({
    id: user.id,
    username: user.username,
    name: user.name,
  });

  return { token, user: { id: user.id, name: user.name } };
}

module.exports = {
  login,
};
