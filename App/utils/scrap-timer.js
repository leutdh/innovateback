const cron = require("node-cron");
const { scrapeDolarHoy, actualizarPrecios } = require("./scraper");

const ejecutarTarea = async () => {
  console.log("Ejecutando tarea de scraping...");
  const dolarValue = await scrapeDolarHoy();

  if (dolarValue) {
    await actualizarPrecios(dolarValue);
  } else {
    console.log("No se pudo obtener el valor del dólar. Tarea omitida.");
  }
};

// Programar la tarea cada 20 minutos
const iniciarCronJob = () => {
  cron.schedule("*/20 * * * *", () => {
    ejecutarTarea();
  });
};

module.exports = iniciarCronJob;
