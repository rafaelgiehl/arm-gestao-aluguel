const express = require('express');
const router = express.Router();
const ContratoLocacao = require('../models/ContratoLocacao');

router.get('/', async (req, res) => {
    try {
        const { busca, status } = req.query;
        const filtros = {};

        if (busca && busca.trim() !== '') {
            filtros.numeroContrato = new RegExp(busca.trim(), 'i'); // Busca por número de contrato
        }

        if (status && status.trim() !== '') {
            filtros.status = status.trim();
        }

        const contratos = await ContratoLocacao.find(filtros).sort({ dataRetirada: -1 }); // Ordena por data de retirada em ordem decrescente
        
        res.render('contratos/index', { 
            titulo: 'Contratos de Locação - ARM',
            paginaAtiva: 'contratos',
            contratos,
            filtros: { 
                busca: busca || '', 
                status: status || '' 
            } // Passa os filtros para a view);
        });    
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao buscar contratos de locação.');
    }
});

router.get('/novo', (req, res) => { 
    res.render('contratos/novo', { 
        titulo: 'Novo Contrato de Locação - ARM',
        paginaAtiva: 'contratos',
        contrato: null,
        acao: '/contratos',
        erro: null
    });
});

router.post('/', async (req, res) => {
    try {
        const dados = { 
            numeroContrato: req.body.numeroContrato, 
            dataRetirada: req.body.dataRetirada, 
            dataDevolucaoPrevista: req.body.dataDevolucaoPrevista,
            valorTotal: Number(req.body.valorTotal),
            status: req.body.status 
        };

        const criado = await ContratoLocacao.create(dados);
        res.render('/contratos/confirmado', { 
            titulo: 'Contrato de Locação Criado - ARM',
            paginaAtiva: 'contratos',
            mensagem: `Contrato de locação ${criado.numeroContrato} criado com sucesso!`,
            item: criado
        });
    } catch (error) {
        console.error(error);
        res.status(400).render('contratos/novo', { 
            titulo: 'Novo Contrato de Locação - ARM',
            paginaAtiva: 'contratos',
            contrato: req.body,
            acao: '/contratos',
            erro: err.code === 11000 ? 'Número de contrato já existe.' : 'Erro ao criar contrato de locação.'
        });
    }
});

router.get('/:id/editar', async (req, res) => {
    try {
        const contrato = await ContratoLocacao.findById(req.params.id);
        if (!contrato) return res.status(404).send('Contrato de locação não encontrado.');

        res.render('contratos/editar', { 
            titulo: 'Editar Contrato de Locação - ARM',
            paginaAtiva: 'contratos',
            contrato,
            acao: `/contratos/${contrato._id}/editar`,
            erro: null
        });
    } catch (error) {
        console.error(error);
        res.status(400).send('ID inválido.');
    }   
});

router.post('/:id/editar', async (req, res) => {
    try {
        const dados = { 
            numeroContrato: req.body.numeroContrato, 
            dataRetirada: req.body.dataRetirada, 
            dataDevolucaoPrevista: req.body.dataDevolucaoPrevista,
            valorTotal: Number(req.body.valorTotal),
            status: req.body.status 
        };

        await ContratoLocacao.findByIdAndUpdate(req.params.id, dados, { 
            new: true, 
            runValidators: true 
        });

        res.redirect('/contratos');
    } catch (error) {
        console.error(error);
        res.status(400).render('contratos/editar', { 
            titulo: 'Editar Contrato de Locação - ARM',
            paginaAtiva: 'contratos',
            contrato: { ...req.body, _id: req.params.id },
            acao: `/contratos/${req.params.id}/editar`,
            erro: 'Erro ao atualizar contrato de locação.'
        });
    } 
});

router.post('/:id/excluir', async (req, res) => {
    try {
        await ContratoLocacao.findByIdAndDelete(req.params.id);
        res.redirect('/contratos');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao excluir contrato de locação.');
    }
});

module.exports = router;