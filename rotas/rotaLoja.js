const express = require('express');
const router = express.Router();

const { criarLoja, listarLoja, deletarLoja, editarLoja} = require("../controles/controleLoja");

router.post("/lojas", criarLoja);
router.get("/lojas", listarLoja);
router.put("/lojas/:id", editarLoja);
router.delete("/lojas/:id", deletarLoja);

module.exports = router;