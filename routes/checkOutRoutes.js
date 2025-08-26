const express = require("express");
const Product = require("../models/Product"); // notice no `.js`
const router = express.Router();

// Home / product listing
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.render("index", { title: "Home", products });
  } catch (err) {
    res.status(500).send("Error fetching products");
  }
});

// Add more CRUD routes here (create, update, delete)

module.exports = router; // ✅ Correct for server.js
