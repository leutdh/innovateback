const express = require("express");
const router = express.Router();
const {
  getModelosPlay,
  CreateModeloPlay,
  getModeloPlayPorId,
  DeleteModeloPlay,
} = require("../controladores/modeloplay-controller");

router.post("/", CreateModeloPlay);
router.get("/", getModelosPlay);
router.get("/:id", getModeloPlayPorId);
router.delete("/:id", DeleteModeloPlay);

module.exports = router;
