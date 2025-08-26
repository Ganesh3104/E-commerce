const express = require("express");
const Product = require("../models/product");
const router = express.Router();


// helper: ensure cart exists
function getCart(req) {
if (!req.session.cart) req.session.cart = [];
return req.session.cart;
}


// VIEW CART
router.get("/", async (req, res) => {
const cart = getCart(req);
// join with product docs
const items = [];
for (const line of cart) {
const p = await Product.findById(line.productId);
if (p) items.push({ product: p, qty: line.qty, lineTotal: p.price * line.qty });
}
const total = items.reduce((s, it) => s + it.lineTotal, 0);
res.render("cart", { title: "Your Cart", items, total });
});


// ADD to cart
router.post("/add/:id", async (req, res) => {
const qty = Math.max(1, parseInt(req.body.qty || "1", 10));
const product = await Product.findById(req.params.id);
if (!product) return res.status(404).send("Product not found");
const cart = getCart(req);
const existing = cart.find((c) => String(c.productId) === String(product._id));
if (existing) existing.qty += qty; else cart.push({ productId: product._id, qty });
res.redirect("/cart");
});


// UPDATE qty
router.post("/update/:id", (req, res) => {
const qty = Math.max(1, parseInt(req.body.qty || "1", 10));
const cart = getCart(req);
const line = cart.find((c) => String(c.productId) === String(req.params.id));
if (line) line.qty = qty;
res.redirect("/cart");
});


// REMOVE item
router.post("/remove/:id", (req, res) => {
const cart = getCart(req);
req.session.cart = cart.filter((c) => String(c.productId) !== String(req.params.id));
res.redirect("/cart");
});


module.exports = router;