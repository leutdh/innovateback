const express = require("express");
const router = express.Router();
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsOnOffer,
} = require("../controladores/products.controller");
const { upload } = require("../middlewares/multer");
const { scrapeDolarHoy, actualizarPrecios } = require("../utils/scraper");

// Ruta para crear un producto con hasta 5 imágenes
router.post("/products", upload.array("imagenes", 5), createProduct);

// Obtener todos los productos
router.get("/products", getAllProducts);


// Obtener productos en oferta
router.get("/products/ofertas", getProductsOnOffer);

// Obtener un producto por ID
router.get("/products/:slug", getProductById);

// Actualizar un producto por ID
router.put("/products/:id", updateProduct);

// Eliminar un producto por ID
router.delete("/products/:id", deleteProduct);

router.post("/actualizar-precios", async (req, res) => {
  try {
    console.log("Iniciando actualización manual de precios...");

    // Obtener el valor del dólar desde la web
    const dolarValue = await scrapeDolarHoy();

    if (!dolarValue) {
      return res.status(500).json({
        success: false,
        message: "No se pudo obtener el valor del dólar.",
      });
    }

    // Actualizar los precios en la base de datos
    await actualizarPrecios(dolarValue);

    res.status(200).json({
      success: true,
      message: "Precios actualizados correctamente.",
      dolarValue,
    });
  } catch (error) {
    console.error("Error al actualizar precios:", error);
    res.status(500).json({
      success: false,
      message: "Ocurrió un error al intentar actualizar los precios.",
      error: error.message,
    });
  }
});



module.exports = router;
