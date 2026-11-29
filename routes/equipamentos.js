const express = require('express');
const router = express.Router();
const Equipamento = require('../models/Equipamento');


//listar equipamentos
router.get('/', async (req, res) => {
  try {
    const { busca, categoria, status } = req.query;
    const filtro = {};

    if (busca && busca.trim() !== '') {
      const regex = new RegExp(busca.trim(), 'i'); 
      filtro.$or = [
        { nome: regex },
        { descricao: regex }
      ];
    }

    if (categoria && categoria.trim() !== '') {
      filtro.categoria = new RegExp(`^${categoria.trim()}$`, 'i');
    }

    if (status === 'true' || status === 'false') {
      filtro.status = status === 'true';
    }

    const equipamentos = await Equipamento.find(filtro).sort({ createdAt: -1 });
    const categorias = await Equipamento.distinct('categoria');

    res.render('equipamentos/index', { 
      titulo: 'Equipamentos - ARM', 
      paginaAtiva: 'equipamentos',
      equipamentos, categorias, 
      filtros: { busca: busca || ' ', 
        categoria: categoria || ' ', 
        status: status || ' ' 
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Erro ao buscar equipamentos');
  }
});  

//formulario de cadastro de equipamentos
router.get('/novo',  (req, res) => {
  res.render('equipamentos/form', { 
    titulo: 'Novo Equipamento - ARM',
    paginaAtiva: 'equipamentos',
    equipamento: null,
    acao: '/equipamentos/novo',
    metodo: 'POST',
    erro: null
  });
});

    //criar equipamento
router.post('/novo', async (req, res) => {
  try {
    const dados = { nome: req.body.nome, 
      descricao: req.body.descricao, 
      categoria: req.body.categoria, 
      valorDiaria:Number(req.body.valorDiaria),
      status: Boolean(req.body.status) 
    };

    const criado = await Equipamento.create(dados);
    res.render('equipamentos/confirmado',{
      titulo: 'Equipamento Cadastrado - ARM',
      paginaAtiva: 'equipamentos',
      mensagem: 'Equipamento cadastrado com sucesso!',
      equipamento: criado
      
    });
  } catch (error) {
    console.error(error);
    res.status(400).render('equipamentos/form', {
      titulo: 'Novo Equipamento - ARM',
      paginaAtiva: 'equipamentos',
      equipamento: req.body,
      acao: '/equipamentos',
      metodo: 'POST',
      erro: err.code === 11000 ? 'Equipamento já cadastrado' : 'Erro ao cadastrar equipamento'
    });
  }
});

    //editar equipamento
router.get('/:id/editar', async (req, res) => {
  try {
    const equipamento = await Equipamento.findById(req.params.id);
    if (!equipamento) return res.status(404).send('equipamento não encontrado');
    
    res.render('equipamentos/form', {
        titulo: 'Editar Equipamento - ARM',
        paginaAtiva: 'equipamentos',  
        equipamento,
        acao: `/equipamentos/${equipamento._id}/editar`,
        metodo: 'POST',
        erro: null
    });

  } catch (error) {
    console.error(error);
    res.status(400).send('Erro ao buscar equipamento');
  }
});

    //atualizar equipamento
router.post('/:id/editar', async (req, res) => {
  try {
    const dados = {
      nome: req.body.nome,
      descricao: req.body.descricao,
      categoria: req.body.categoria,
      valorDiaria: Number(req.body.valorDiaria),
      status: Boolean(req.body.status)
    };

    const atualizado = await Equipamento.findByIdAndUpdate(
      req.params.id, 
      dados, 
      { new: true, runValidators: true }
    );

    if (!atualizado) return res.status(404).send('equipamento não encontrado');
    res.redirect('/equipamentos');
  } catch (error) {
    console.error(error);
    res.status(400).render('equipamentos/form', {
      titulo: 'Editar Equipamento - ARM',
      paginaAtiva: 'equipamentos',
      equipamento: { ...req.body, _id: req.params.id },
      acao: `/equipamentos/${req.params.id}/editar`,
      metodo: 'POST',
      erro: 'Erro ao atualizar o equipamento. Verifique os dados e tente novamente.'
    });
  }  
});  

    //deletar equipamento
router.post('/:id/deletar', async (req, res) => {
  try {
    await Equipamento.findByIdAndDelete(req.params.id);
    res.redirect('/equipamentos');
  } catch (error) {
    console.error(error);
    res.status(400).send('Erro ao deletar equipamento');
  }
});

module.exports = router;



