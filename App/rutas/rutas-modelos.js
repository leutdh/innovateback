const express = require("express");
const router = express.Router();
const { CrearModelo, obtenerModelos, obtenerModeloPorId, eliminarModelo } = require("../controladores/modelos-controller");

router.post("/", CrearModelo);
router.get("/", obtenerModelos);
router.get("/:id", obtenerModeloPorId);
router.delete("/:id", eliminarModelo);

module.exports = router;
