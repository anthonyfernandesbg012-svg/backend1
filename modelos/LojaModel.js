const mongoose = require('mongoose')

const lojaSchema = new mongoose.Schema({
    endereco: {type: String, required: true},
    cep: {type: String, required: true},
    gerente: {type: String, required: true},
    cidade: {type: String, required: true},
});

module.exports = mongoose.model('Lojas', lojaSchema);