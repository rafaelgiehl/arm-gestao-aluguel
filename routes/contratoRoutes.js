const express = require('express');
const router = express.Router();
const ContratoLocacao = require('../models/ContratoLocacao');

function escaparRegex(texto) {
  return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Listar todos
router.get('/lst', async (req, res) => {
  const contratos = await ContratoLocacao.find().sort({ createdAt: -1 });
  res.render('contratos/lst', {
    contratos,
    pesquisar: '',
    mensagemVazia: contratos.length === 0 ? 'Nenhum contrato cadastrado.' : null
  });
});

// Filtrar por Número do Contrato ou Status
router.post('/lst', async (req, res) => {
  const termo = (req.body.pesquisar || '').trim().slice(0, 60);
  const filtro = termo
    ? {
        $or: [
          { numeroContrato: new RegExp(escaparRegex(termo), 'i') },
          { status: new RegExp(escaparRegex(termo), 'i') }
        ]
      }
    : {};

  const contratos = await ContratoLocacao.find(filtro).sort({ createdAt: -1 });
  res.render('contratos/lst', {
    contratos,
    pesquisar: termo,
    mensagemVazia: contratos.length === 0 ? 'Nenhum contrato encontrado para a pesquisa.' : null
  });
});

// Formulário de cadastro
router.get('/add', (req, res) => {
  res.render('contratos/add');
});

// Salvar cadastro
router.post('/add', async (req, res) => {
  await ContratoLocacao.create({
    numeroContrato: req.body.numeroContrato,
    dataRetirada: req.body.dataRetirada,
    dataDevolucaoPrevista: req.body.dataDevolucaoPrevista,
    valorTotal: parseFloat(req.body.valorTotal),
    status: req.body.status
  });
  res.redirect('/contrato/lst');
});

// Formulário de edição
router.get('/edt/:id', async (req, res) => {
  const contrato = await ContratoLocacao.findById(req.params.id);
  res.render('contratos/edt', { contrato });
});

// Salvar edição
router.post('/edt/:id', async (req, res) => {
  await ContratoLocacao.findByIdAndUpdate(req.params.id, {
    numeroContrato: req.body.numeroContrato,
    dataRetirada: req.body.dataRetirada,
    dataDevolucaoPrevista: req.body.dataDevolucaoPrevista,
    valorTotal: parseFloat(req.body.valorTotal),
    status: req.body.status
  });
  res.redirect('/contrato/lst');
});

// Excluir
router.get('/del/:id', async (req, res) => {
  await ContratoLocacao.findByIdAndDelete(req.params.id);
  res.redirect('/contrato/lst');
});

module.exports = router;