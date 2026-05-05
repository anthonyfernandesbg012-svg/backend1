const Cliente = require('../modelos/ClienteModel')

const criarCliente = async (req, res) => {
    const { nome, idade, valorPago, suco } = req.body
    
    if (!nome || !idade) {
        return res.status(400).json({ msg: "Preencha os campos obrigatórios" })
    }

    try {
        const clienteExiste = await Cliente.findOne({ nome })

        if (clienteExiste) {
            return res.status(409).json({ msg: "Cliente já existe" })
        }

        const novoCliente = await Cliente.create({nome,idade,valorPago: valorPago || 0,suco})
        res.status(201).json({ msg: "Cliente registrado", cliente: novoCliente })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao registrar cliente", error: error.message })
    }
}

const listarCliente = async (req, res) => {
    try {
        const clientes = await Cliente.find().populate('suco')
        res.json(clientes)
    } catch (error) {
        res.status(500).json({ msg: "Erro ao listar", error: error.message })
    }
}

const deletarCliente = async (req, res) => {
    const { id } = req.params
    try {
        const cliente = await Cliente.findByIdAndDelete(id)
        if (!cliente) {
            return res.status(404).json({ msg: "Cliente não encontrado" })
        }
        res.json({ msg: "Cliente apagado!" })
    } catch (error) {
        res.status(500).json({ msg: "Erro ao deletar", error: error.message })
    }
}

const editarCliente = async (req, res) => {
    const { id } = req.params;
    const { nome, idade, valorPago, suco } = req.body;

    try {
        const cliente = await Cliente.findById(id);

        if (!cliente) {
            return res.status(404).json({ msg: "Cliente não encontrado" });
        }

        if (nome) cliente.nome = nome;
        if (idade) cliente.idade = idade;
        if (valorPago !== undefined) cliente.valorPago = valorPago;
        if (suco) cliente.suco = suco;

        await cliente.save();

        res.json({ msg: "Cliente atualizado com sucesso", cliente });

    } catch (error) {
        res.status(500).json({
            msg: "Erro ao atualizar cliente",
            error: error.message
        });
    }
}

module.exports = { deletarCliente, listarCliente, criarCliente, editarCliente };