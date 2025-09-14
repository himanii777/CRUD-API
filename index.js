import express from "express";
import mongoose from "mongoose";
import Product from "./models/product.model.js";

const app = express();
const PORT = 3000;

app.use(express.json());

/*if u want url encoded form:
app.use(express.urlencoded({extended: false}))
*/

app.get("/", (req, res) => {
  res.sendStatus(200);
});

//posting the products
app.post("/api/products", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// viewing the products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({}); // {} retrieves all data
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//get a specific ID product
app.get("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const products = await Product.findById(id); // {} retrieves all data
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//update product
//send a json with updted param
app.put("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body);
    if (!product) {
      return res.status(404).json({ message: "Product not founs" });
    }
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//delete product

app.delete("/api/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

mongoose
  .connect(
    "mongodb+srv://Himani:Himani@crud.rqth0hp.mongodb.net/CRUD-API?retryWrites=true&w=majority&appName=CRUD"
  )
  .then(() => {
    console.log("Connected to the database");
  })
  .catch(() => {
    console.log("Connection Failed!!");
  });

/*
Initially was:
mongodb+srv://Himani:<db_password>@crud.rqth0hp.mongodb.net/?retryWrites=true&w=majority&appName=CRUD
add password and a name=> CRUD-API
*/

app.listen(PORT, () => {
  console.log(`The server has started in http://localhost:${PORT}/`);
});
