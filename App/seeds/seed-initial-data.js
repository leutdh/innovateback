/**
 * Script de seed para poblar la base de datos con datos iniciales
 * Ejecutar: node App/seeds/seed-initial-data.js
 */

const { sequelize, connectDB } = require("../server");
const Marcas = require("../modelos/model-marcas");
const TiposProducto = require("../modelos/model-tiposproducto");
const Atributos = require("../modelos/model-atributos");
const Categoria = require("../modelos/model-categorias");

const seedData = async () => {
  try {
    console.log("🌱 Iniciando seed de datos...");

    // Conectar a la base de datos
    await connectDB();

    // ==========================================
    // 1. CREAR MARCAS
    // ==========================================
    console.log("📦 Creando marcas...");
    const marcas = await Marcas.bulkCreate(
      [
        { nombre: "Apple", slug: "apple", descripcion: "Productos Apple Inc." },
        { nombre: "Samsung", slug: "samsung", descripcion: "Samsung Electronics" },
        { nombre: "Sony", slug: "sony", descripcion: "Sony Corporation" },
        { nombre: "Microsoft", slug: "microsoft", descripcion: "Microsoft Corporation" },
        { nombre: "Xiaomi", slug: "xiaomi", descripcion: "Xiaomi Corporation" },
        { nombre: "Motorola", slug: "motorola", descripcion: "Motorola Mobility" },
        { nombre: "Nintendo", slug: "nintendo", descripcion: "Nintendo Co., Ltd." },
      ],
      { ignoreDuplicates: true }
    );
    console.log(`✅ ${marcas.length} marcas creadas`);

    // ==========================================
    // 2. CREAR CATEGORÍAS
    // ==========================================
    console.log("📦 Creando categorías...");
    const categorias = await Categoria.bulkCreate(
      [
        { nombre: "Electrónica", descripcion: "Productos electrónicos" },
        { nombre: "Gaming", descripcion: "Consolas y videojuegos" },
        { nombre: "Telefonía", descripcion: "Smartphones y accesorios" },
        { nombre: "Computación", descripcion: "Laptops, tablets y accesorios" },
        { nombre: "Audio", descripcion: "Auriculares y parlantes" },
        { nombre: "Accesorios", descripcion: "Accesorios varios" },
      ],
      { ignoreDuplicates: true }
    );
    console.log(`✅ ${categorias.length} categorías creadas`);

    // ==========================================
    // 3. CREAR TIPOS DE PRODUCTO
    // ==========================================
    console.log("📦 Creando tipos de producto...");
    const tipos = await TiposProducto.bulkCreate(
      [
        {
          nombre: "Smartphone",
          descripcion: "Teléfonos inteligentes",
          icono: "📱",
        },
        {
          nombre: "Consola",
          descripcion: "Consolas de videojuegos",
          icono: "🎮",
        },
        {
          nombre: "Tablet",
          descripcion: "Tabletas electrónicas",
          icono: "📱",
        },
        {
          nombre: "Laptop",
          descripcion: "Computadoras portátiles",
          icono: "💻",
        },
        {
          nombre: "Auriculares",
          descripcion: "Auriculares y audífonos",
          icono: "🎧",
        },
        {
          nombre: "Smartwatch",
          descripcion: "Relojes inteligentes",
          icono: "⌚",
        },
        {
          nombre: "Accesorio",
          descripcion: "Accesorios varios",
          icono: "🔌",
        },
      ],
      { ignoreDuplicates: true }
    );
    console.log(`✅ ${tipos.length} tipos de producto creados`);

    // ==========================================
    // 4. CREAR ATRIBUTOS PARA SMARTPHONES
    // ==========================================
    console.log("📦 Creando atributos para Smartphones...");
    const tipoSmartphone = await TiposProducto.findOne({
      where: { nombre: "Smartphone" },
    });

    if (tipoSmartphone) {
      await Atributos.bulkCreate(
        [
          {
            nombre: "Almacenamiento",
            tipo_dato: "lista",
            unidad: "GB",
            id_tipo: tipoSmartphone.id_tipo,
            requerido: true,
            mostrar_en_filtros: true,
            orden: 1,
          },
          {
            nombre: "RAM",
            tipo_dato: "lista",
            unidad: "GB",
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: true,
            orden: 2,
          },
          {
            nombre: "Batería",
            tipo_dato: "numero",
            unidad: "%",
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: false,
            orden: 3,
          },
          {
            nombre: "Pantalla",
            tipo_dato: "texto",
            unidad: "pulgadas",
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: false,
            orden: 4,
          },
          {
            nombre: "Procesador",
            tipo_dato: "texto",
            unidad: null,
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: false,
            orden: 5,
          },
          {
            nombre: "Cámara",
            tipo_dato: "texto",
            unidad: "MP",
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: false,
            orden: 6,
          },
          {
            nombre: "Color",
            tipo_dato: "lista",
            unidad: null,
            id_tipo: tipoSmartphone.id_tipo,
            requerido: false,
            mostrar_en_filtros: true,
            orden: 7,
          },
        ],
        { ignoreDuplicates: true }
      );
      console.log("✅ Atributos de Smartphone creados");
    }

    // ==========================================
    // 5. CREAR ATRIBUTOS PARA CONSOLAS
    // ==========================================
    console.log("📦 Creando atributos para Consolas...");
    const tipoConsola = await TiposProducto.findOne({
      where: { nombre: "Consola" },
    });

    if (tipoConsola) {
      await Atributos.bulkCreate(
        [
          {
            nombre: "Almacenamiento",
            tipo_dato: "lista",
            unidad: "GB",
            id_tipo: tipoConsola.id_tipo,
            requerido: true,
            mostrar_en_filtros: true,
            orden: 1,
          },
          {
            nombre: "Versión",
            tipo_dato: "lista",
            unidad: null,
            id_tipo: tipoConsola.id_tipo,
            requerido: false,
            mostrar_en_filtros: true,
            orden: 2,
          },
          {
            nombre: "Controles incluidos",
            tipo_dato: "numero",
            unidad: null,
            id_tipo: tipoConsola.id_tipo,
            requerido: false,
            mostrar_en_filtros: false,
            orden: 3,
          },
          {
            nombre: "Color",
            tipo_dato: "lista",
            unidad: null,
            id_tipo: tipoConsola.id_tipo,
            requerido: false,
            mostrar_en_filtros: true,
            orden: 4,
          },
        ],
        { ignoreDuplicates: true }
      );
      console.log("✅ Atributos de Consola creados");
    }

    // ==========================================
    // 6. CREAR ATRIBUTOS GLOBALES
    // ==========================================
    console.log("📦 Creando atributos globales...");
    await Atributos.bulkCreate(
      [
        {
          nombre: "Garantía",
          tipo_dato: "numero",
          unidad: "meses",
          id_tipo: null, // Global
          requerido: false,
          mostrar_en_filtros: false,
          orden: 100,
        },
        {
          nombre: "Incluye cargador",
          tipo_dato: "booleano",
          unidad: null,
          id_tipo: null, // Global
          requerido: false,
          mostrar_en_filtros: false,
          orden: 101,
        },
      ],
      { ignoreDuplicates: true }
    );
    console.log("✅ Atributos globales creados");

    console.log("\n🎉 Seed completado exitosamente!");
    console.log("\n📊 Resumen:");
    console.log(`  - Marcas: ${await Marcas.count()}`);
    console.log(`  - Categorías: ${await Categoria.count()}`);
    console.log(`  - Tipos de Producto: ${await TiposProducto.count()}`);
    console.log(`  - Atributos: ${await Atributos.count()}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error en seed:", error.message);
    console.error(error.stack);
    process.exit(1);
  }
};

// Ejecutar seed
seedData();
