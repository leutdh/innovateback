const express = require("express");
const router = express.Router();
const Marcas = require("../modelos/model-marcas");
const Productos = require("../modelos/model-products");

// GET todas las marcas activas
router.get("/", async (req, res) => {
  try {
    const marcas = await Marcas.findAll({
      where: { activo: true },
      order: [["nombre", "ASC"]],
    });
    res.json(marcas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET una marca por ID
router.get("/:id", async (req, res) => {
  try {
    const marca = await Marcas.findByPk(req.params.id);
    if (!marca) {
      return res.status(404).json({ error: "Marca no encontrada" });
    }
    res.json(marca);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET productos de una marca
router.get("/:id/productos", async (req, res) => {
  try {
    const productos = await Productos.findAll({
      where: { id_marca: req.params.id, activo: true },
      include: [
        { model: Marcas, as: "marca" },
      ],
    });
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST crear nueva marca
router.post("/", async (req, res) => {
  try {
    const marca = await Marcas.create(req.body);
    res.status(201).json(marca);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT actualizar marca
router.put("/:id", async (req, res) => {
  try {
    const marca = await Marcas.findByPk(req.params.id);
    if (!marca) {
      return res.status(404).json({ error: "Marca no encontrada" });
    }
    await marca.update(req.body);
    res.json(marca);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE marca (soft delete)
router.delete("/:id", async (req, res) => {
  try {
    const marca = await Marcas.findByPk(req.params.id);
    if (!marca) {
      return res.status(404).json({ error: "Marca no encontrada" });
    }
    await marca.update({ activo: false });
    res.json({ message: "Marca desactivada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
