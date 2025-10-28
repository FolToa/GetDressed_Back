const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const { uploadCloth, getClothes } = require("../controllers/clothesController");

router.post("/upload", upload.single("image"), uploadCloth);
router.get("/", getClothes);

module.exports = router;
