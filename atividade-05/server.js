const express = require('express');
const app = express();
const port = 3000;

const feedback = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.post('/feedback', (req, res) => {
  const { nome, comentario } = req.body;
  res.send(`Obrigada pelo feedback, ${nome}`);
});

app.post('/feedback/enviar', (req, res) => {
  const { nome, comentario } = req.body;
  feedback.push({ nome, comentario });
  res.redirect('/feedback/lista');
});

app.get('/feedback/lista', (req, res) => {
  const itens = feedback.length === 0
    ? `<li class="feedback-empty">Nenhum feedback ainda. Seja o primeiro!</li>`
    : feedback.map((item, index) => `
        <li class="feedback-item">
          <div class="feedback-item-header">
            <span class="feedback-author">${item.nome}</span>
            <form action="/feedback/remover/${index}" method="POST">
              <button type="submit" class="btn-remover" aria-label="Remover feedback de ${item.nome}">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </button>
            </form>
          </div>
          <p class="feedback-text">${item.comentario}</p>
        </li>
      `).join('');

  res.send(`
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Feedbacks recebidos</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=Inter:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <div class="wrapper lista-wrapper">
        <a href="/" class="back-link">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13 8H3M7 12l-4-4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Voltar ao formulário
        </a>

        <div class="lista-header">
            <p class="eyebrow">Comunidade</p>
            <h1>Feedbacks recebidos</h1>
            <p>Tudo o que as pessoas estão dizendo.</p>
        </div>

        <ul class="feedback-list">
            ${itens}
        </ul>
    </div>
</body>
</html>
  `);
});

// CORRIGIDO: /:index com barra antes dos dois-pontos
app.post('/feedback/remover/:index', (req, res) => {
  const index = parseInt(req.params.index);
  if (!isNaN(index) && feedback[index]) {
    feedback.splice(index, 1);
  }
  res.redirect('/feedback/lista');
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});