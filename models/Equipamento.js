const mongoose = require('mongoose');

const EquipamentoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  codigoSerie: { type: String, required: true, trim: true },
  categoria: { type: String, required: true, trim: true },
  valorDiaria: { type: Number, required: true, min: 0 },
  disponivel: { type: Boolean, required: true, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Equipamento', EquipamentoSchema);