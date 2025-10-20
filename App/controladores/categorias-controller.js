const Categoria = require("../modelos/model-categorias");

const createCategory = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const categoria = await Categoria.create({ nombre, descripcion });
    res.status(201).json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getCategory = async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    res.json({
      status: "success",
      count: categorias.length,
      data: categorias,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const { id } = req.params;
    const categoria = await Categoria.findByPk(id);
    res.json(categoria);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
const DeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Categoria.destroy({ where: { id } });
    res.json({ status: "success", message: "Categoria eliminada" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createCategory,
  DeleteCategory,
  getCategoryById,
  getCategory,
};
