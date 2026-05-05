const express = require('express');
const router = express.Router();

const { criarCliente, listarCliente, deletarCliente, editarCliente} = require("../controles/controleCliente");

router.post("/clientes", criarCliente);
router.get("/clientes", listarCliente);
router.put("/clientes/:id", editarCliente);
router.delete("/clientes/:id",deletarCliente);

module.exports = router;