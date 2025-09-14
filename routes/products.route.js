import express from "express";
import Product from "../models/product.model.js";

const router= express.Router();


//posting the products

/*
if we do this: router.post("/api/products", async (req, res)

but in app, app.use('/api/products', productRouter);

then the path is doubled: /api/products/api/products/

so just do: /api/products -> /

*/
router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// viewing the products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({}); // {} retrieves all data
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//get a specific ID product
router.get("/:id", async (req, res) => {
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
router.put("/:id", async (req, res) => {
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

router.delete("/:id", async (req, res) => {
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

export default router;
