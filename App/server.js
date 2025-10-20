const sequelize = require("./configuracion/database");
const Categoria = require("./modelos/model-categorias");
const Productos = require("./modelos/model-products");
const Imagenes = require("./modelos/model-imagenes");
const ProductImage = require("./modelos/model-productImagenes");
const Telefonos = require("./modelos/model-telefonos");
const Modelo = require("./modelos/model-modelos");
const USD = require("./modelos/model-valorusd");
const Consolas = require("./modelos/model-consolas");
const Modelos_play = require("./modelos/model-modeloplay");
const Version_play = require("./modelos/model-versionplay");
const Usuarios = require("./modelos/model-users");
const RefreshToken = require("./modelos/model-refreshtoken");
const Ordenes = require("./modelos/model-ordenes");

const setupAssociations = () => {
  // 1. Asociaciones Categoría-Productos
  Categoria.hasMany(Productos, {
    foreignKey: "id_categoria",
    as: "productos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Productos.belongsTo(Categoria, {
    foreignKey: "id_categoria",
    as: "categoria",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // 2. Asociaciones Productos-Imágenes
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

  // 3. Asociaciones Imágenes-ProductImage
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

  // 4. Asociaciones Productos-Teléfonos
  Productos.hasOne(Telefonos, {
    foreignKey: "id_product",
    as: "telefono",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Telefonos.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Productos.hasOne(Consolas, {
    foreignKey: "id_product",
    as: "consola",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Consolas.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Modelos_play.hasMany(Consolas, {
    foreignKey: "id_modelo_play",
    as: "consola",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Consolas.belongsTo(Modelos_play, {
    foreignKey: "id_modelo_play",
    as: "modelos_play",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Version_play.hasMany(Consolas, {
    foreignKey: "id_version_play",
    as: "consola",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Consolas.belongsTo(Version_play, {
    foreignKey: "id_version_play",
    as: "version_play",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // 5. Asociaciones Modelo-Teléfonos
  Modelo.hasMany(Telefonos, {
    foreignKey: "id_modelo",
    as: "telefonos",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Telefonos.belongsTo(Modelo, {
    foreignKey: "id_modelo",
    as: "modelo",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  Productos.hasMany(Ordenes, {
    foreignKey: "id_product",
    as: "ordenes",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });
  Ordenes.belongsTo(Productos, {
    foreignKey: "id_product",
    as: "producto",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  });

  // ... resto de las asociaciones
};

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión establecida correctamente.");

    setupAssociations();

    // Primero, eliminamos todas las tablas existentes
    // await sequelize.drop({ cascade: false });
    // Luego creamos las tablas en orden específico
    await Promise.all([
      Usuarios.sync({force: false}),
      Categoria.sync({ force: false }),
      Modelo.sync({ force: false }),
      USD.sync({ force: false }),
      Version_play.sync({ force: false }),
      Modelos_play.sync({ force: false }),
      RefreshToken.sync({force: false}),
     
    ]);
    await Productos.sync({ force: false });
    await Imagenes.sync({ force: false });
    await Promise.all([
      ProductImage.sync({ force: false }),
      Telefonos.sync({ force: false }),
      Consolas.sync({ force: false }),
      Ordenes.sync({force: false}),
    ]);

    console.log("✅ Base de datos sincronizada correctamente");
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
