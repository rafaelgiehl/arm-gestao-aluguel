require('dotenv').config();
const express = require('express');
const path = require('path');
const conectarBanco = require('./config/database');

const indexRoutes = require('./routes/indexRoutes');
const equipamentoRoutes = require('./routes/equipamentoRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const contratoRoutes = require('./routes/contratoRoutes');

const app = express();

// Configurações do EJS e arquivos estáticos
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/', indexRoutes);
app.use('/equipamento', equipamentoRoutes);
app.use('/cliente', clienteRoutes);
app.use('/contrato', contratoRoutes);

const PORT = process.env.PORT || 3001;

conectarBanco()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor ARM rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar no MongoDB:', err);
    process.exit(1);
  });