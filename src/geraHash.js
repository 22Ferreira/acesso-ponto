// geraHash.js
const bcrypt = require('bcryptjs');

async function gerar() {
  const senha = '123456';
  const hash = await bcrypt.hash(senha, 10);
  console.log('Hash gerado:', hash);
}

gerar();
