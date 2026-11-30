const mongoose = require('mongoose');

const ContratoLocacaoSchema = new mongoose.Schema({
  numeroContrato: { type: String, required: true, trim: true },
  dataRetirada: { type: Date, required: true },
  dataDevolucaoPrevista: { type: Date, required: true },
  valorTotal: { type: Number, required: true, min: 0 },
  status: { type: String, required: true, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('ContratoLocacao', ContratoLocacaoSchema);