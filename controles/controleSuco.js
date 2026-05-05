const Suco = require('../modelos/SucoModel')

const criarSuco = async (req, res) => {
    const { nome, sabor, preco, tamanho } = req.body
    
    if (!nome || !sabor || !preco) {
        return res.status(400).json({ msg: "Preencha todos os campos" })
    }

    try {
        const sucoExiste = await Suco.findOne({ nome })

        if (sucoExiste) {
            return res.status(409).json({ msg: "Suco já existe" })
        }

        const novoSuco = await Suco.create({ nome, sabor, preco, tamanho })
        res.status(201).json({ msg: "Suco registrado", suco: novoSuco })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao registrar suco", error: error.message })
    }
}

const listarSuco = async (req, res) => {
    try {
        const sucos = await Suco.find()
        res.json(sucos)
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar", error: error.message })
    }
}

const deletarSuco = async (req, res) => {
    const { id } = req.params
    try {
        const suco = await Suco.findByIdAndDelete(id)
        if (!suco) {
            return res.status(404).json({ msg: "Suco não encontrado" })
        }
        res.json({ msg: "Suco apagado!" })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar", error: error.message })
    }
}

const editarSuco = async (req, res) => {
    const { id } = req.params;
    const { nome, sabor, preco, tamanho } = req.body;

    try {
        const suco = await Suco.findById(id);

        if (!suco) {
            return res.status(404).json({ msg: "Suco não encontrado" });
        }

        if (nome) suco.nome = nome;
        if (sabor) suco.sabor = sabor;
        if (preco !== undefined) suco.preco = preco;
        if (tamanho !== undefined) suco.tamanho = tamanho;

        await suco.save();

        res.json({ msg: "Suco atualizado com sucesso", suco });

    } catch (error) {
        res.status(500).json({
            msg: "Erro ao atualizar suco",
            error: error.message
        });
    }
}

module.exports = { deletarSuco, listarSuco, criarSuco, editarSuco };