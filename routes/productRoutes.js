// routes/productRoutes.js
import express from "express";
import { getProducts, createProduct } from "../controllers/productController.js";

const router = express.Router();

// GET all products
router.get("/", getProducts);

// POST create a new product
router.post("/", createProduct);

export default router;
