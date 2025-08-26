// seeder.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";
import connectDB from "./config/db.js";

dotenv.config();
connectDB();

const products = [
  {
    name: "iPhone 14 Pro",
    price: 120000,
    description: "Latest Apple flagship smartphone with A16 Bionic chip.",
    image: "/public/images/iphone 14 pro.jpg",
  },
  {
    name: "Samsung Galaxy S23",
    price: 95000,
    description: "Samsung’s premium Android phone with Snapdragon 8 Gen 2.",
    image: "/public/images/samsung s23.jpg",
  },
  {
    name: "MacBook Air M2",
    price: 115000,
    description: "Lightweight Apple laptop powered by M2 chip.",
    image: "/public/images/macbook m2.jpg",
  },
  {
    name: "Dell XPS 13",
    price: 98000,
    description: "Premium ultrabook with Intel i7 and OLED display.",
    image: "/public/images/dell xps.jpg",
  },
  {
    name: "Sony WH-1000XM5",
    price: 35000,
    description: "Industry-leading noise cancelling headphones.",
    image: "/public/images/sony wh.jpg",
  },
  {
    name: "Apple Watch Series 8",
    price: 45000,
    description: "Smartwatch with advanced health and fitness tracking.",
    image: "/public/images/apple watch.jpg",
  },
  {
    name: "iPad Pro 12.9",
    price: 130000,
    description: "High-performance tablet with Liquid Retina XDR display.",
    image: "/public/images/ipad pro.jpg",
  },
  {
    name: "Canon EOS R6",
    price: 210000,
    description: "Professional mirrorless camera with 20MP full-frame sensor.",
    image: "/public/images/canon cam.jpg",
  },
  {
    name: "Logitech MX Master 3",
    price: 9500,
    description: "Ergonomic wireless mouse with MagSpeed scrolling.",
    image: "/public/images/logitech mouse.jpg",
  },
  {
    name: "Bose SoundLink Revolve+",
    price: 29000,
    description: "Portable Bluetooth speaker with 360° sound.",
    image: "/public/images/bose sound.jpg",
  },
];

const importData = async () => {
  try {
    await Product.deleteMany(); // Clear old data
    await Product.insertMany(products);
    console.log("10 Products inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("Error inserting products:", err);
    process.exit(1);
  }
};

importData();
