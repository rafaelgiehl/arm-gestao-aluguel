const express = require('express');
const router = express.Router();
const Equipamento = require('../models/Equipamento');
const Cliente = require('../models/Cliente');
const ContratoLocacao = require('../models/ContratoLocacao');

router.get('/', async (req, res) => {
  const [totalEquipamentos, totalClientes, totalContratos] = await Promise.all([
    Equipamento.countDocuments(),
    Cliente.countDocuments(),
    ContratoLocacao.countDocuments()
  ]);

  res.render('dashboard', {
    totalEquipamentos,
    totalClientes,
    totalContratos
  });
});

module.exports = router;