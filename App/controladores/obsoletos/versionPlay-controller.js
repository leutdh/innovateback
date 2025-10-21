const Version_play = require("../modelos/model-versionplay")

const getVersionPlay = async (req, res) => {
    try {
      const VersionPlay = await Version_play.findAll();
      res.json({
        status: "success",
        count: VersionPlay.length,
        data: VersionPlay,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  const CreateVersionPlay = async (req, res) => {
    try {
      const { version_play } = req.body;
      const VersionPlay = await Version_play.create({ version_play });
      res.status(201).json(VersionPlay);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  const getVersionPlayPorId = async (req, res) => {
    try {
      const { id } = req.params;
      const VersionPlay = await Version_play.findByPk(id);
      res.json(VersionPlay);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  const DeleteVersionPlay = async (req, res) => {
    try {
      const { id } = req.params;
      await Version_play.destroy({ where: { id } });
      res.json({ status: "success", message: "Modelo eliminado" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  };
  
  module.exports = {
    getVersionPlay,
    CreateVersionPlay,
    getVersionPlayPorId,
    DeleteVersionPlay,
  };