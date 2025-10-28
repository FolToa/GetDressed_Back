const Cloth = require("../models/Cloth");
const cloudinary = require("cloudinary").v2;
const fs = require("fs");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

exports.uploadCloth = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "tenues",
      use_filename: true,
    });

    const cloth = await Cloth.create({
      type: req.body.type,
      imageUrl: result.secure_url,
    });

    fs.unlinkSync(req.file.path); // Supprime le fichier temporaire local
    res.json(cloth);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur upload vêtement" });
  }
};

exports.getClothes = async (req, res) => {
  const clothes = await Cloth.find().sort({ createdAt: -1 });
  res.json(clothes);
};
