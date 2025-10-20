const Products = require("../modelos/Products.model");
const cloudinary = require("../configuracion/cloudinary");
const { v4: uuidv4 } = require("uuid");

// Crear un nuevo producto con imágenes
const createProduct = async (req, res) => {
  try {
    const {
      codigo,
      nombre_producto,
      tipo_producto,
      estado,
      almacenamiento,
      bateria,
      descripcion,
      especificaciones,
      precio_venta_pesos,
      precio_venta_usd,
      oferta, // Nuevo campo
    } = req.body;

    // Subir imágenes a Cloudinary con nombres únicos
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map((file) => {
        const uniqueFilename = `producto_${uuidv4()}`;
        return cloudinary.uploader.upload(
          `data:image/jpeg;base64,${file.buffer.toString("base64")}`,
          {
            folder: "innovate",
            public_id: uniqueFilename,
            resource_type: "image",
          }
        );
      });

      const results = await Promise.all(uploadPromises);
      imageUrls = results.map((result) => result.secure_url);
    }

    // Crear el producto en la base de datos
    const newProduct = await Products.create({
      codigo,
      nombre_producto,
      tipo_producto,
      estado,
      almacenamiento,
      bateria: bateria || null,
      descripcion,
      especificaciones: especificaciones ? JSON.parse(especificaciones) : null,
      precio_venta_pesos,
      precio_venta_usd,
      oferta, // Guardar oferta con su valor o el valor predeterminado
      imagenes: imageUrls,
    });

    res
      .status(201)
      .json({ message: "Producto creado exitosamente", data: newProduct });
  } catch (error) {
    console.error("Error al crear el producto:", error);
    res.status(500).json({ error: "Error al crear el producto" });
  }
};

// Obtener todos los productos
const getAllProducts = async (req, res) => {
  try {
    const products = await Products.findAll();
    res.json({ data: products });
  } catch (error) {
    console.error("Error al obtener los productos:", error);
    res.status(500).json({ error: "Error al obtener los productos" });
  }
};

// Obtener productos con oferta en true

const getProductsOnOffer = async (req, res) => {
  try {
    // Consultar productos con oferta en true
    const products = await Products.findAll({
      where: {
        oferta: true,
      },
    });

    res.json({ data: products });
  } catch (error) {
    console.error("Error al obtener los productos en oferta:", error);
    res.status(500).json({ error: "Error al obtener los productos en oferta" });
  }
};

// Obtener un producto por ID
const getProductById = async (req, res) => {
  try {
    const { slug } = req.params;

    // Buscar producto donde el campo 'slug' coincida
    const product = await Products.findOne({
      where: { slug },
    });

    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.json({ data: product });
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    res.status(500).json({ error: "Error al obtener el producto" });
  }
};

// Actualizar un producto por ID
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      codigo,
      nombre_producto,
      tipo_producto,
      estado,
      almacenamiento,
      bateria,
      descripcion,
      especificaciones,
      precio_venta_pesos,
      precio_venta_usd,
      oferta, // Nuevo campo
    } = req.body;

    const product = await Products.findByPk(id);
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await product.update({
      codigo,
      nombre_producto,
      tipo_producto,
      estado,
      almacenamiento,
      bateria,
      descripcion,
      especificaciones: especificaciones ? JSON.parse(especificaciones) : null,
      precio_venta_pesos,
      precio_venta_usd,
      oferta, // Actualizar el campo oferta
    });

    res.json({ message: "Producto actualizado correctamente", data: product });
  } catch (error) {
    console.error("Error al actualizar el producto:", error);
    res.status(500).json({ error: "Error al actualizar el producto" });
  }
};

// Eliminar un producto por ID
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Products.findByPk(id);
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    await product.destroy();
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar el producto:", error);
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsOnOffer,
};
