const express = require('express');
const router = express.Router();
const Cliente = require('../models/Cliente');

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Listar todos
router.get('/lst', async (req, res) => {
  const clientes = await Cliente.find().sort({ createdAt: -1 });
  res.render('clientes/lst', {
    clientes,
    pesquisar: '',
    mensagemVazia: clientes.length === 0 ? 'Nenhum cliente cadastrado.' : null
  });
});

// Filtrar por Nome ou CPF/CNPJ
router.post('/lst', async (req, res) => {
  const termo = (req.body.pesquisar || '').trim().slice(0, 60);
  const filtro = termo
    ? {
        $or: [
          { nome: new RegExp(escaparRegex(termo), 'i') },
          { cpfCnpj: new RegExp(escaparRegex(termo), 'i') }
        ]
      }
    : {};

  const clientes = await Cliente.find(filtro).sort({ createdAt: -1 });
  res.render('clientes/lst', {
    clientes,
    pesquisar: termo,
    mensagemVazia: clientes.length === 0 ? 'Nenhum cliente encontrado para a pesquisa.' : null
  });
});

// Formulário de cadastro
router.get('/add', (req, res) => {
  res.render('clientes/add');
});

// Salvar cadastro
router.post('/add', async (req, res) => {
  await Cliente.create({
    nome: req.body.nome,
    cpfCnpj: req.body.cpfCnpj,
    telefone: req.body.telefone,
    email: req.body.email,
    ativo: req.body.ativo === 'true'
  });
  res.redirect('/cliente/lst');
});

// Formulário de edição
router.get('/edt/:id', async (req, res) => {
  const cliente = await Cliente.findById(req.params.id);
  res.render('clientes/edt', { cliente });
});

// Salvar edição
router.post('/edt/:id', async (req, res) => {
  await Cliente.findByIdAndUpdate(req.params.id, {
    nome: req.body.nome,
    cpfCnpj: req.body.cpfCnpj,
    telefone: req.body.telefone,
    email: req.body.email,
    ativo: req.body.ativo === 'true'
  });
  res.redirect('/cliente/lst');
});

// Excluir
router.get('/del/:id', async (req, res) => {
  await Cliente.findByIdAndDelete(req.params.id);
  res.redirect('/cliente/lst');
});

module.exports = router;