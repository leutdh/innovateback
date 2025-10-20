const puppeteer = require("puppeteer");
const Products = require("../modelos/Products.model");
const sequelize = require("../configuracion/database");

const usd = require("../modelos/model-valorusd");

// Función para hacer el scraping con Puppeteer
async function scrapeDolarHoy() {
  const url = "https://dolarhoy.com";

  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Navega a la página y espera que cargue
    await page.goto(url, { waitUntil: "domcontentloaded" });

    // Espera y selecciona el valor correcto
    await page.waitForSelector(
      "div.tile.is-parent.is-7.is-vertical div.venta div.val"
    );
    const dolarValueElement = await page.$(
      "div.tile.is-parent.is-7.is-vertical div.venta div.val"
    );

    if (dolarValueElement) {
      const dolarValueText = await page.evaluate(
        (el) => el.textContent.trim(),
        dolarValueElement
      );
      const dolarValue = parseFloat(
        dolarValueText.replace("$", "").replace(",", "")
      );

      if (!isNaN(dolarValue)) {
        console.log(`El precio del dólar es: ${dolarValue}`);
        await browser.close();
        return dolarValue;
      }
    }

    throw new Error("No se pudo extraer el valor del dólar");
  } catch (error) {
    console.error("Error en el scraping:", error.message);
    return null; // Manejar error devolviendo null
  }
}

// Función para actualizar los precios en la base de datos
const actualizarPrecios = async (dolarValue) => {
  const t = await sequelize.transaction();
  try {
    await usd.update({ valor_usd: dolarValue }, { where: {}, transaction: t }); // Actualiza directamente
    await t.commit();
    console.log("Valor del USD actualizado correctamente.", dolarValue);
  } catch (error) {
    await t.rollback();
    console.error("Error al actualizar el valor del USD:", error);
    throw error;
  }
};

module.exports = { scrapeDolarHoy, actualizarPrecios };
