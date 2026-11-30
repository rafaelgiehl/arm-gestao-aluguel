const mongoose = require('mongoose');
const dns = require('dns');

// Força o Node.js a usar DNS públicos (Google e Cloudflare)
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

async function conectarBanco() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado ao MongoDB com sucesso!');
  } catch (erro) {
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  }
}

module.exports = conectarBanco;