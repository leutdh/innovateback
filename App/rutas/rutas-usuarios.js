const express = require("express");
const router = express.Router();
const {
  CreateUsuario,
  LoginUsuario,
  Logout,
  Loginn,
  refreshTok, 
} = require("../controladores/usuarios-controller");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/register", CreateUsuario);
// router.post("/login", LoginUsuario);
router.post("/login", Loginn);
router.get("/refresh-token", refreshTok)
router.post("/logout", Logout);


module.exports = router;
