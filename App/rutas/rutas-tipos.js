const express = require("express");
const router = express.Router();
const TiposProducto = require("../modelos/model-tiposproducto");
const Atributos = require("../modelos/model-atributos");
const Productos = require("../modelos/model-products");
const { getAtributosPorTipo } = require("../utils/product-helpers");

// GET todos los tipos activos
router.get("/", async (req, res) => {
  try {
    const tipos = await TiposProducto.findAll({
      where: { activo: true },
      order: [["nombre", "ASC"]],
    });
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET un tipo por ID
router.get("/:id", async (req, res) => {
  try {
    const tipo = await TiposProducto.findByPk(req.params.id);
    if (!tipo) {
      return res.status(404).json({ error: "Tipo no encontrado" });
    }
    res.json(tipo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET atributos de un tipo específico
router.get("/:id/atributos", async (req, res) => {
  try {
    const atributos = await getAtributosPorTipo(parseInt(req.params.id));
    res.json(atributos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET productos de un tipo
router.get("/:id/productos", async (req, res) => {
  try {
    const productos = await Productos.findAll({
      where: { id_tipo: req.params.id, activo: true },
      include: [
        { model: TiposProducto, as: "tipo" },
      ],
    });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST crear nuevo tipo
router.post("/", async (req, res) => {
  try {
    const tipo = await TiposProducto.create(req.body);
    res.status(201).json(tipo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT actualizar tipo
router.put("/:id", async (req, res) => {
  try {
    const tipo = await TiposProducto.findByPk(req.params.id);
    if (!tipo) {
      return res.status(404).json({ error: "Tipo no encontrado" });
    }
    await tipo.update(req.body);
    res.json(tipo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE tipo (soft delete)
router.delete("/:id", async (req, res) => {
  try {
    const tipo = await TiposProducto.findByPk(req.params.id);
    if (!tipo) {
      return res.status(404).json({ error: "Tipo no encontrado" });
    }
    await tipo.update({ activo: false });
    res.json({ message: "Tipo desactivado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
