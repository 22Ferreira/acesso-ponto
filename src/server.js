const express = require('express');
const router = require('./app'); // seu router exportado

const app = express();  // aqui cria a aplicação Express

app.use(express.json());
app.use('/api', router);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server rodando na porta ${PORT}`);
});