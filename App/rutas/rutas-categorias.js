const express = require("express");
const router = express.Router();
const {
  createCategory,
  DeleteCategory,
  getCategoryById,
  getCategory,
} = require("../controladores/categorias-controller");

// Ruta para crear una categoría
router.post("/", createCategory);
router.get("/", getCategory);
router.get("/:id", getCategoryById);
router.delete("/:id", DeleteCategory);


module.exports = router;
