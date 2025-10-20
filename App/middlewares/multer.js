const multer = require("multer");

// Configuración de Multer para almacenar archivos en la memoria
const storage = multer.memoryStorage();

// Crear una instancia de Multer con la configuración de memoria
const upload = multer({ storage: storage });

module.exports = { storage, upload };