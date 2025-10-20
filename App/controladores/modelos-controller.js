const Modelos = require("../modelos/model-modelos");

const CrearModelo = async (req, res) => {
  try {
    const { modelo_telefono } = req.body;
    const modelo = await Modelos.create({ modelo_telefono });
    res.status(201).json(modelo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const obtenerModelos = async (req, res) => {
  try {
    const modelos = await Modelos.findAll();
    res.json({
      status: "success",
      count: modelos.length,
      data: modelos,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

const obtenerModeloPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const modelo = await Modelos.findByPk(id);
    res.json(modelo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

const eliminarModelo = async (req, res) => {
  try {
    const { id } = req.params;
    await Modelos.destroy({ where: { id } });
    res.json({ status: "success", message: "Modelo eliminado" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}


module.exports = { CrearModelo, obtenerModelos, obtenerModeloPorId, eliminarModelo };
