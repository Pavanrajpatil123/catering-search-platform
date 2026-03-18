const express = require("express");
const { getCaterers, getCaterer, addCaterer } = require("../controllers/catererController");

const router = express.Router();

router.get("/", getCaterers);
router.get("/:id", getCaterer);
router.post("/", addCaterer);

module.exports = router;
