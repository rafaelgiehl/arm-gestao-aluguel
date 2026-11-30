const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  cpfCnpj: { type: String, required: true, trim: true },
  telefone: { type: String, required: true, trim: true },
  email: { type: String, required: false, trim: true },
  ativo: { type: Boolean, required: true, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Cliente', ClienteSchema);