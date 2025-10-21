const express = require("express");
const router = express.Router();
const Variantes = require("../modelos/model-variantes");
const VarianteAtributos = require("../modelos/model-varianteatributos");
const Atributos = require("../modelos/model-atributos");
const Productos = require("../modelos/model-products");

// GET todas las variantes de un producto
router.get("/producto/:id_product", async (req, res) => {
  try {
    const variantes = await Variantes.findAll({
      where: { id_product: req.params.id_product, activo: true },
      include: [
        {
          model: VarianteAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
      ],
      order: [["precio_adicional", "ASC"]],
    });
    res.json(variantes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET una variante por ID
router.get("/:id", async (req, res) => {
  try {
    const variante = await Variantes.findByPk(req.params.id, {
      include: [
        {
          model: VarianteAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
        {
          model: Productos,
          as: "producto",
        },
      ],
    });

    if (!variante) {
      return res.status(404).json({ error: "Variante no encontrada" });
    }

    res.json(variante);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST crear nueva variante
router.post("/", async (req, res) => {
  const t = await require("../configuracion/database").transaction();
  try {
    const { atributos, ...varianteData } = req.body;

    // Crear variante
    const variante = await Variantes.create(varianteData, { transaction: t });

    // Crear atributos de la variante
    if (atributos && atributos.length > 0) {
      const varianteAtributos = atributos.map((attr) => ({
        id_variante: variante.id_variante,
        id_atributo: attr.id_atributo,
        valor: attr.valor,
      }));
      await VarianteAtributos.bulkCreate(varianteAtributos, { transaction: t });
    }

    await t.commit();

    // Obtener variante completa
    const varianteCompleta = await Variantes.findByPk(variante.id_variante, {
      include: [
        {
          model: VarianteAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
      ],
    });

    res.status(201).json(varianteCompleta);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

// PUT actualizar variante
router.put("/:id", async (req, res) => {
  const t = await require("../configuracion/database").transaction();
  try {
    const { atributos, ...varianteData } = req.body;

    const variante = await Variantes.findByPk(req.params.id);
    if (!variante) {
      await t.rollback();
      return res.status(404).json({ error: "Variante no encontrada" });
    }

    // Actualizar variante
    await variante.update(varianteData, { transaction: t });

    // Actualizar atributos si se enviaron
    if (atributos) {
      // Eliminar atributos existentes
      await VarianteAtributos.destroy({
        where: { id_variante: req.params.id },
        transaction: t,
      });

      // Crear nuevos atributos
      if (atributos.length > 0) {
        const varianteAtributos = atributos.map((attr) => ({
          id_variante: variante.id_variante,
          id_atributo: attr.id_atributo,
          valor: attr.valor,
        }));
        await VarianteAtributos.bulkCreate(varianteAtributos, {
          transaction: t,
        });
      }
    }

    await t.commit();

    // Obtener variante actualizada
    const varianteActualizada = await Variantes.findByPk(req.params.id, {
      include: [
        {
          model: VarianteAtributos,
          as: "atributos",
          include: [{ model: Atributos, as: "atributo" }],
        },
      ],
    });

    res.json(varianteActualizada);
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

// DELETE variante (soft delete)
router.delete("/:id", async (req, res) => {
  try {
    const variante = await Variantes.findByPk(req.params.id);
    if (!variante) {
      return res.status(404).json({ error: "Variante no encontrada" });
    }

    await variante.update({ activo: false });
    res.json({ message: "Variante desactivada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH actualizar stock de variante
router.patch("/:id/stock", async (req, res) => {
  try {
    const { stock_cantidad } = req.body;
    const variante = await Variantes.findByPk(req.params.id);

    if (!variante) {
      return res.status(404).json({ error: "Variante no encontrada" });
    }

    await variante.update({ stock_cantidad });
    res.json(variante);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
