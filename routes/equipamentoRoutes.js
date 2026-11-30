const express = require('express');
const router = express.Router();
const Equipamento = require('../models/Equipamento');

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Listar todos
router.get('/lst', async (req, res) => {
  const equipamentos = await Equipamento.find().sort({ createdAt: -1 });
  res.render('equipamentos/lst', {
    equipamentos,
    pesquisar: '',
    mensagemVazia: equipamentos.length === 0 ? 'Nenhum equipamento cadastrado.' : null
  });
});

// Filtrar por Nome ou Categoria
router.post('/lst', async (req, res) => {
  const termo = (req.body.pesquisar || '').trim().slice(0, 60);
  const filtro = termo
    ? {
        $or: [
          { nome: new RegExp(escaparRegex(termo), 'i') },
          { categoria: new RegExp(escaparRegex(termo), 'i') }
        ]
      }
    : {};

  const equipamentos = await Equipamento.find(filtro).sort({ createdAt: -1 });
  res.render('equipamentos/lst', {
    equipamentos,
    pesquisar: termo,
    mensagemVazia: equipamentos.length === 0 ? 'Nenhum equipamento encontrado para a pesquisa.' : null
  });
});

// Formulário de cadastro
router.get('/add', (req, res) => {
  res.render('equipamentos/add');
});

// Salvar cadastro
router.post('/add', async (req, res) => {
  await Equipamento.create({
    nome: req.body.nome,
    codigoSerie: req.body.codigoSerie,
    categoria: req.body.categoria,
    valorDiaria: parseFloat(req.body.valorDiaria),
    disponivel: req.body.disponivel === 'true'
  });
  res.redirect('/equipamento/lst');
});

// Formulário de edição
router.get('/edt/:id', async (req, res) => {
  const equipamento = await Equipamento.findById(req.params.id);
  res.render('equipamentos/edt', { equipamento });
});

// Salvar edição
router.post('/edt/:id', async (req, res) => {
  await Equipamento.findByIdAndUpdate(req.params.id, {
    nome: req.body.nome,
    codigoSerie: req.body.codigoSerie,
    categoria: req.body.categoria,
    valorDiaria: parseFloat(req.body.valorDiaria),
    disponivel: req.body.disponivel === 'true'
  });
  res.redirect('/equipamento/lst');
});

// Excluir
router.get('/del/:id', async (req, res) => {
  await Equipamento.findByIdAndDelete(req.params.id);
  res.redirect('/equipamento/lst');
});

module.exports = router;