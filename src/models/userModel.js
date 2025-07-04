// src/models/userModel.js
const { users } = require('../database/index');

// Buscar usuário pelo username
function getUserByUsername(username) {
  return users.find(user => user.username === username);
}

// Buscar usuário pelo ID
function getUserById(id) {
  return users.find(user => user.id === id);
}

module.exports = {
  users,
  getUserByUsername,
  getUserById,
};
