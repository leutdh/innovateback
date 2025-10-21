const express = require("express");
const cors = require("cors"); // Importa la librería cors
require("dotenv").config();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const { connectDB } = require("./App/server");
const ProductsRoute = require("./App/rutas/Products.ruta");
const CategoryRoute = require("./App/rutas/rutas-categorias");
const ProductosRuta = require("./App/rutas/rutas-productos");
const ModelosRuta = require("./App/rutas/rutas-modelos");
const ModelosPlayRuta = require("./App/rutas/rutas-modelosPlay");
const VersionPlayRuta = require("./App/rutas/rutas-versionPlay");
const UsuariosRuta = require("./App/rutas/rutas-usuarios");
const OrdersRuta = require("./App/rutas/rutas-ordenes");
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
app.use("/modelos", ModelosRuta);
app.use("/modelosplay", ModelosPlayRuta);
app.use("/versionplay", VersionPlayRuta);
app.use("/user", UsuariosRuta);
app.use("/ordenes", OrdersRuta);

// Iniciar tareas programadas
iniciarCronJob();

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
