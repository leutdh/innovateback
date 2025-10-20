const express = require("express");
const router = express.Router();
const {
  getVersionPlay,
  CreateVersionPlay,
  getVersionPlayPorId,
  DeleteVersionPlay,
} = require("../controladores/versionPlay-controller");

router.post("/", CreateVersionPlay);
router.get("/", getVersionPlay);
router.get("/:id", getVersionPlayPorId);
router.delete("/:id", DeleteVersionPlay);

module.exports = router;
