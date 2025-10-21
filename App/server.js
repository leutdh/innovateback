const sequelize = require("./configuracion/database");

// Modelos base
const Categoria = require("./modelos/model-categorias");
const Marcas = require("./modelos/model-marcas");
const TiposProducto = require("./modelos/model-tiposproducto");
const Atributos = require("./modelos/model-atributos");

// Productos
const Productos = require("./modelos/model-products");
const ProductoAtributos = require("./modelos/model-productoatributos");
const Variantes = require("./modelos/model-variantes");
const VarianteAtributos = require("./modelos/model-varianteatributos");

// Imágenes
const Imagenes = require("./modelos/model-imagenes");
const ProductImage = require("./modelos/model-productImagenes");

// Usuarios (mantenemos para autenticación admin)
const Usuarios = require("./modelos/model-users");
const RefreshToken = require("./modelos/model-refreshtoken");

// Otros
const USD = require("./modelos/model-valorusd");

const setupAssociations = () => {
  // ==========================================
  // 1. ASOCIACIONES: CATEGORÍAS
  // ==========================================
  Categoria.hasMany(Productos, {
    foreignKey: "id_categoria",
    as: "productos",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });
  Productos.belongsTo(Categoria, {
    foreignKey: "id_categoria",
    as: "categoria",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 2. ASOCIACIONES: MARCAS
  // ==========================================
  Marcas.hasMany(Productos, {
    foreignKey: "id_marca",
    as: "productos",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });
  Productos.belongsTo(Marcas, {
    foreignKey: "id_marca",
    as: "marca",
    onDelete: "SET NULL",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 3. ASOCIACIONES: TIPOS DE PRODUCTO
  // ==========================================
  TiposProducto.hasMany(Productos, {
    foreignKey: "id_tipo",
    as: "productos",
    onDelete: "RESTRICT", // No permitir eliminar un tipo si hay productos
    onUpdate: "CASCADE",
  });
  Productos.belongsTo(TiposProducto, {
    foreignKey: "id_tipo",
    as: "tipo",
    onDelete: "RESTRICT",
    onUpdate: "CASCADE",
  });

  // Atributos pertenecen a tipos de producto
  TiposProducto.hasMany(Atributos, {
    foreignKey: "id_tipo",
    as: "atributos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Atributos.belongsTo(TiposProducto, {
    foreignKey: "id_tipo",
    as: "tipoProducto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 4. ASOCIACIONES: PRODUCTO ATRIBUTOS (EAV)
  // ==========================================
  Productos.hasMany(ProductoAtributos, {
    foreignKey: "id_product",
    as: "atributos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  ProductoAtributos.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Atributos.hasMany(ProductoAtributos, {
    foreignKey: "id_atributo",
    as: "productosAtributos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  ProductoAtributos.belongsTo(Atributos, {
    foreignKey: "id_atributo",
    as: "atributo",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 5. ASOCIACIONES: VARIANTES
  // ==========================================
  Productos.hasMany(Variantes, {
    foreignKey: "id_product",
    as: "variantes",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Variantes.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // Variante Atributos
  Variantes.hasMany(VarianteAtributos, {
    foreignKey: "id_variante",
    as: "atributos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  VarianteAtributos.belongsTo(Variantes, {
    foreignKey: "id_variante",
    as: "variante",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Atributos.hasMany(VarianteAtributos, {
    foreignKey: "id_atributo",
    as: "variantesAtributos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  VarianteAtributos.belongsTo(Atributos, {
    foreignKey: "id_atributo",
    as: "atributo",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 6. ASOCIACIONES: IMÁGENES (Many-to-Many)
  // ==========================================
  Productos.belongsToMany(Imagenes, {
    through: ProductImage,
    foreignKey: "id_product",
    otherKey: "id_imagenes",
    as: "imagenes",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Imagenes.belongsToMany(Productos, {
    through: ProductImage,
    foreignKey: "id_imagenes",
    otherKey: "id_product",
    as: "productos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // También mantener las asociaciones directas para flexibilidad
  Productos.hasMany(ProductImage, {
    foreignKey: "id_product",
    as: "productImages",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  ProductImage.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Imagenes.hasMany(ProductImage, {
    foreignKey: "id_imagenes",
    as: "productImages",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  ProductImage.belongsTo(Imagenes, {
    foreignKey: "id_imagenes",
    as: "imagen",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // ==========================================
  // 7. ASOCIACIONES: USUARIOS Y REFRESH TOKENS
  // ==========================================
  Usuarios.hasMany(RefreshToken, {
    foreignKey: "id_usuario",
    as: "refreshTokens",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  RefreshToken.belongsTo(Usuarios, {
    foreignKey: "id_usuario",
    as: "usuario",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
};

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida correctamente.");

    setupAssociations();

    // ⚠️ RECREAR BASE DE DATOS - Comentado después de la primera ejecución
    // console.log("⚠️  RECREANDO BASE DE DATOS (force: true)...");
    // await sequelize.sync({ force: true });
    // console.log("✅ Tablas recreadas exitosamente");

    // Sincronizar tablas en orden de dependencias
    console.log("📦 Sincronizando tablas base...");

    // 1. Tablas independientes (sin foreign keys)
    await Promise.all([
      Usuarios.sync({ force: false }),
      Categoria.sync({ force: false }),
      Marcas.sync({ force: false }),
      TiposProducto.sync({ force: false }),
      USD.sync({ force: false }),
      Imagenes.sync({ force: false }),
    ]);

    // 2. Atributos (depende de TiposProducto)
    await Atributos.sync({ force: false });

    // 3. Productos (depende de Categoria, Marcas, TiposProducto)
    await Productos.sync({ force: false });

    // 4. Tablas que dependen de Productos
    await Promise.all([
      ProductImage.sync({ force: false }),
      ProductoAtributos.sync({ force: false }),
      Variantes.sync({ force: false }),
      RefreshToken.sync({ force: false }),
    ]);

    // 5. Tablas que dependen de Variantes
    await VarianteAtributos.sync({ force: false });

    console.log("✅ Base de datos sincronizada correctamente");
    console.log("📊 Modelos disponibles:");
    console.log("  - Marcas, TiposProducto, Atributos");
    console.log("  - Productos, ProductoAtributos, Variantes");
    console.log("  - Usuarios (admin), Categorias, Imagenes");
  } catch (error) {
    console.error("❌ Error de conexión:", error.message);
    console.error("Stack trace:", error.stack);
    throw error;
  }
};

module.exports = {
  sequelize,
  connectDB,
};
