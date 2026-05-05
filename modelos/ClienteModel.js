const mongoose = require('mongoose')

const clienteSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    idade: {type: Number, required: true},
    valorPago: {type: Number, default: 0},
    suco: {type: mongoose.Schema.Types.ObjectId, ref: 'Suco'}
});

module.exports = mongoose.model('Cliente', clienteSchema);