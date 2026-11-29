const express = require('express');
const router = express.Router();    
const Cliente = require('../models/Cliente');

router.get('/', async (req, res) => {
  try {
    const { busca, status } = req.query;
    const filtro = {};  

    if (busca && busca.trim() !== '') {
      const regex = new RegExp(busca.trim(), 'i'); 
      filtro.$or = [
        { nome: regex },
        { cpfCnpj: regex }
      ];
    }

    if (status === 'true' || status === 'false') {
      filtro.status = status === 'true';
    }

    const clientes = await Cliente.find(filtro).sort({ createdAt: -1 });
    
    res.render('clientes/index', { 
      titulo: 'Clientes - ARM', 
      paginaAtiva: 'clientes',
      clientes,  
      filtros: { busca: busca || ' ', 
        status: status || ' ' 
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao listar clientes');
  }
}); 

router.get('/novo', (req, res) => {
  res.render('clientes/form', { 
    titulo: 'Novo Cliente - ARM',
    paginaAtiva: 'clientes',
    cliente: null,
    acao: '/clientes',
    erro: null
  });
});

router.post('/', async (req, res) => {
    try {
        const dados = {
            nome: req.body.nome,
            cpfCnpj: req.body.cpfCnpj,
            telefone: req.body.telefone,
            email: req.body.email || ' ',
            status: Boolean(req.body.status)
        };

        const criado = await Cliente.create(dados);
        res.render('clientes/sucesso', { 
            titulo: 'Cliente Criado - ARM',
            paginaAtiva: 'clientes',
            mensagem: 'Cliente criado com sucesso!',
            cliente: criado
        });
    } catch (err) {
        console.error(err);
        res.status(400).render('clientes/form', { 
            titulo: 'Novo Cliente - ARM',
            paginaAtiva: 'clientes',
            cliente: req.body,
            acao: '/clientes',
            erro: 'Verifique os campos obrigatórios e tente novamente.'
        });
    }
});

router.get('/:id/editar', async (req, res) => {
  try {
    const cliente = await Cliente.findById(req.params.id);
    if (!cliente) return res.status(404).send('Cliente não encontrado');

    res.render('clientes/form', {
        titulo: 'Editar Cliente - ARM',
        paginaAtiva: 'clientes',
        cliente,
        acao: `/clientes/${cliente.id}/editar`,
        erro: null
    });
  } catch (err) {
    console.error(err);
    res.status(400).send('ID de cliente inválido');
  }
});

router.post('/:id/editar', async (req, res) => {
  try {
    const dados = {
      nome: req.body.nome,
      cpfCnpj: req.body.cpfCnpj,
      telefone: req.body.telefone,
      email: req.body.email || ' ',
      status: Boolean(req.body.status)
    };

    await Cliente.findByIdAndUpdate(req.params.id, dados, { new: true, runValidators: true });

    res.redirect('/clientes');
  } catch (err) {
    console.error(err);
    res.status(400).render('clientes/form', {
      titulo: 'Editar Cliente - ARM',
      paginaAtiva: 'clientes',
      cliente:{ ...req.body, _id: req.params.id },
      acao: `/clientes/${req.params.id}/editar`,
      erro: 'Erro ao atualizar cliente.'
    });
  }
});

router.post('/:id/deletar', async (req, res) => {
  try {
    await Cliente.findByIdAndDelete(req.params.id);
    res.redirect('/clientes');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao deletar cliente');
  }
});

module.exports = router;
