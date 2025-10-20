const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/multer");
const {
  CrearProducto,
  obtenerProductos,
  obtenerProductoPorSlug,
  deleteProduct,
  ModificarProducto,
  obtenerProductoPorSlugModif
} = require("../controladores/productos-controller");

router.post("/", upload.array("imagenes", 5), CrearProducto);
router.get("/", obtenerProductos);
router.get("/:slug", obtenerProductoPorSlug);

router.get("/modificar/:slug", obtenerProductoPorSlugModif);
router.delete("/:id_product", deleteProduct);
router.put("/:id_product", ModificarProducto);


module.exports = router;
