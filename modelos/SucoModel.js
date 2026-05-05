const mongoose = require('mongoose')

const SucoSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    sabor: {type: String, required: true},
    preco: {type: Number, required: true},
    tamanho: {type: Number},
});

module.exports = mongoose.model('Suco', SucoSchema);