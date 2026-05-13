const express = require('express');
const app = express();
app.use(express.json());

// Rotas que devem lançar erros:
app.get('/erro-sync', (req, res) => {
  throw new Error('Erro síncrono intencional');
});
app.get('/erro-async', async (req, res, next) => {
  try { throw new Error('Erro assíncrono intencional'); }
  catch (err) { next(err); }
});

// TODO: Adicione APÓS as rotas:
// 1. Handler 404 (rota não encontrada) → { erro: "Rota não encontrada" }
// 2. Handler global de erros (4 params) → { erro: err.message }
// Ambos devem responder com Content-Type: application/json

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
