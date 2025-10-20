const Modelos_play = require("../modelos/model-modeloplay");

const getModelosPlay = async (req, res) => {
  try {
    const modelosPlay = await Modelos_play.findAll();
    res.json({
      status: "success",
      count: modelosPlay.length,
      data: modelosPlay,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const CreateModeloPlay = async (req, res) => {
  try {
    const { modelo_play } = req.body;
    const ModeloPlay = await Modelos_play.create({ modelo_play });
    res.status(201).json(ModeloPlay);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getModeloPlayPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const ModelosPlay = await Modelos_play.findByPk(id);
    res.json(ModelosPlay);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const DeleteModeloPlay = async (req, res) => {
  try {
    const { id } = req.params;
    await Modelos_play.destroy({ where: { id } });
    res.json({ status: "success", message: "Modelo eliminado" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getModelosPlay,
  CreateModeloPlay,
  getModeloPlayPorId,
  DeleteModeloPlay,
};
