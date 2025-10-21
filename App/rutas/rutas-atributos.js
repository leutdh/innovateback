const express = require("express");
const router = express.Router();
const Atributos = require("../modelos/model-atributos");
const TiposProducto = require("../modelos/model-tiposproducto");
const { Op } = require("sequelize");

// GET todos los atributos activos (con filtro opcional por tipo)
router.get("/", async (req, res) => {
  try {
    const { id_tipo } = req.query;

    let where = { activo: true };

    if (id_tipo) {
      // Si se especifica id_tipo, obtener atributos de ese tipo + globales
      where[Op.or] = [
        { id_tipo: parseInt(id_tipo) },
        { id_tipo: null }
      ];
    }

    const atributos = await Atributos.findAll({
      where,
      include: [
        {
          model: TiposProducto,
          as: "tipoProducto",
          required: false,
        },
      ],
      order: [["orden", "ASC"], ["nombre", "ASC"]],
    });

    res.json(atributos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET atributos globales (sin tipo específico)
router.get("/globales", async (req, res) => {
  try {
    const atributos = await Atributos.findAll({
      where: { id_tipo: null, activo: true },
      order: [["orden", "ASC"], ["nombre", "ASC"]],
    });
    res.json(atributos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET un atributo por ID
router.get("/:id", async (req, res) => {
  try {
    const atributo = await Atributos.findByPk(req.params.id, {
      include: [
        {
          model: TiposProducto,
          as: "tipoProducto",
        },
      ],
    });
    if (!atributo) {
      return res.status(404).json({ error: "Atributo no encontrado" });
    }
    res.json(atributo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST crear nuevo atributo
router.post("/", async (req, res) => {
  try {
    const atributo = await Atributos.create(req.body);
    res.status(201).json(atributo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT actualizar atributo
router.put("/:id", async (req, res) => {
  try {
    const atributo = await Atributos.findByPk(req.params.id);
    if (!atributo) {
      return res.status(404).json({ error: "Atributo no encontrado" });
    }
    await atributo.update(req.body);
    res.json(atributo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE atributo (soft delete)
router.delete("/:id", async (req, res) => {
  try {
    const atributo = await Atributos.findByPk(req.params.id);
    if (!atributo) {
      return res.status(404).json({ error: "Atributo no encontrado" });
    }
    await atributo.update({ activo: false });
    res.json({ message: "Atributo desactivado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
