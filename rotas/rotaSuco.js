const express = require('express');
const router = express.Router();

const { criarSuco, listarSuco, deletarSuco, editarSuco} = require("../controles/controleSuco");

router.post("/sucos", criarSuco);
router.get("/sucos", listarSuco);
router.put("/sucos/:id", editarSuco);
router.delete("/sucos/:id", deletarSuco);

module.exports = router;