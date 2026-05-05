const LojaModel = require('../modelos/LojaModel')

const criarLoja = async (req, res) => {
    const { endereco, cep, gerente, cidade } = req.body
    
    if (!endereco || !cep || !gerente || !cidade) {
        return res.status(400).json({ msg: "Preencha todos os campos" })
    }

    try {
        const lojaExiste = await LojaModel.findOne({ endereco })

        if (lojaExiste) {
            return res.status(409).json({ msg: "Loja já existe" })
        }

        const novaLoja = await LojaModel.create({ endereco, cep, gerente, cidade })
        res.status(201).json({ msg: "Loja registrada", loja: novaLoja })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao registrar loja", error: error.message })
    }
}

const listarLoja = async (req, res) => {
    try {
        const lojas = await LojaModel.find()
        res.json(lojas)
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar", error: error.message })
    }
}

const deletarLoja = async (req, res) => {
    const { id } = req.params
    try {
        const loja = await LojaModel.findByIdAndDelete(id)
        if (!loja) {
            return res.status(404).json({ msg: "Loja não encontrada" })
        }
        res.json({ msg: "Loja apagada!" })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar", error: error.message })
    }
}

const editarLoja = async (req, res) => {
    const { id } = req.params;
    const { endereco, cep, gerente, cidade } = req.body;

    try {
        const loja = await LojaModel.findById(id);

        if (!loja) {
            return res.status(404).json({ msg: "Loja não encontrada" });
        }

        if (endereco) loja.endereco = endereco;
        if (cep) loja.cep = cep;
        if (gerente) loja.gerente = gerente;
        if (cidade) loja.cidade = cidade;

        await loja.save();

        res.json({ msg: "Loja atualizada com sucesso", loja });

    } catch (error) {
        res.status(500).json({
            msg: "Erro ao atualizar loja", error: error.message
        });
    }
}

module.exports = { deletarLoja, listarLoja, criarLoja, editarLoja };