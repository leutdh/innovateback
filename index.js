const express = require("express");
const cors = require("cors"); // Importa la librería cors
require("dotenv").config();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const { connectDB } = require("./App/server");
const ProductsRoute = require("./App/rutas/Products.ruta");
const CategoryRoute = require("./App/rutas/rutas-categorias");
const ProductosRuta = require("./App/rutas/rutas-productos");

// ✅ NUEVAS RUTAS - Sistema EAV
const MarcasRuta = require("./App/rutas/rutas-marcas");
const TiposRuta = require("./App/rutas/rutas-tipos");
const AtributosRuta = require("./App/rutas/rutas-atributos");
const VariantesRuta = require("./App/rutas/rutas-variantes");

// ⚠️ RUTAS OBSOLETAS - Comentadas temporalmente
// const ModelosRuta = require("./App/rutas/rutas-modelos");
// const ModelosPlayRuta = require("./App/rutas/rutas-modelosPlay");
// const VersionPlayRuta = require("./App/rutas/rutas-versionPlay");
// const OrdersRuta = require("./App/rutas/rutas-ordenes"); // Sistema de órdenes eliminado

const UsuariosRuta = require("./App/rutas/rutas-usuarios");
const iniciarCronJob = require("./App/utils/scrap-timer");


const PORT = process.env.PORT || 3000;
const app = express();
app.use(cookieParser()); // Habilitar el manejo de cookies
// Configuración de CORS
app.use(cors("*")); // Permitir solicitudes desde cualquier origen

app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// CONEXION A LA BASE DE DATOS
connectDB();

// Rutas
app.use("/api", ProductsRoute);
app.use("/categorias", CategoryRoute);
app.use("/productos", ProductosRuta);

// ✅ NUEVAS RUTAS - Sistema EAV
app.use("/api/marcas", MarcasRuta);
app.use("/api/tipos", TiposRuta);
app.use("/api/atributos", AtributosRuta);
app.use("/api/variantes", VariantesRuta);

// ⚠️ RUTAS OBSOLETAS - Comentadas temporalmente (ver MIGRACION_PENDIENTE.md)
// app.use("/modelos", ModelosRuta);
// app.use("/modelosplay", ModelosPlayRuta);
// app.use("/versionplay", VersionPlayRuta);
// app.use("/ordenes", OrdersRuta); // Sistema de órdenes eliminado

app.use("/user", UsuariosRuta);

// Iniciar tareas programadas
iniciarCronJob();

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
