
const sequelize = require("../configuracion/database");
const Ordenes = require("../modelos/model-ordenes");
const Productos = require("../modelos/model-products");

const createOrder = async (req, res) => {
  const t = await sequelize.transaction();

  try {
    const { id_product, name_product, nombreApellido, precioPesos, precioUsd } =
      req.body;

    const newOrder = await Ordenes.create(
      {
        id_product,
        name_product,
        nombreApellido,
        precioPesos,
        precioUsd,
      },
      { transaction: t }
    );

    await t.commit();
    res.status(201).json({
      success: true,
      message: "Orden creada exitosamente.",
      newOrder,
    });
  } catch {
    await t.rollback();
    res.status(500).json({
      success: false,
      message: "Ocurrió un error al intentar crear la orden.",
    });
  }
};

const getAllOrders = async (req, res) => {
  
  try {
    const orders = await Ordenes.findAll({
      include: [
        {
          model: Productos,
          as: "producto",
        },
      ],
    });

    

    res.status(200).json({
      success: true,
      message: "Lista de órdenes obtenida correctamente.",
      orders,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Ocurrió un error al intentar obtener la lista de órdenes.",
    });
  }
};

const getOrderById = async (req, res) => {
  const { id } = req.params;

  try {
    const order = await Ordenes.findByPk(id, {
      include: Products,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "No se encontró la orden solicitada.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Orden obtenida correctamente.",
      order,
    });
  } catch {
    res.status(500).json({
      success: false,
      message: "Ocurrió un error al intentar obtener la orden.",
    });
  }
};

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
};
