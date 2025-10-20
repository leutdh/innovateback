const express = require("express");
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  getOrderById,
} = require("../controladores/ordenes-controller");

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/:id", getOrderById);

module.exports = router;
