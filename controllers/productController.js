import Product from "../models/product.js";
import fs from 'fs';
import path from 'path';

// CREATE
export const createProduct = async (req, res) => {
    try {

        const {title, price}=req.body;
        const image = req.file ? req.file.filename : undefined;

        const product = await Product.create({title, image, price});
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// READ ALL
export const getProducts = async (req, res) => {
    try {
        // const products = await Product.find().sort({ createdAt: -1 });
        const products = await Product.find();
        res.json(products); 
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE
export const updateProduct = async (req, res) => {
    // try {
    //     const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    //     res.json(updated);
    // } catch (error) {
    //     res.status(500).json({ error: error.message });
    // }

    try {
    const { id } = req.params;
    const { title, price } = req.body;
    const product = await Product.findById(id);
    if (!product) return res.json({ message: "Product not found" });

    // If a new file uploaded, delete old file
    if (req.file) {
      if (product.image) {
        const oldPath = path.join("uploads", product.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      product.image = req.file.filename;
    }

    if (title !== undefined) product.title = title;
    if (price !== undefined) product.price = price;

    await product.save();
    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

// DELETE
export const deleteProduct = async (req, res) => {
    // try {
    //     await Product.findByIdAndDelete(req.params.id);
    //     res.json({ message: "deleted successfully" });

    //second code
    //  try {
    // const { id } = req.params; 
    // const product = await Product.findById(id);

    // // delete image file if exists
    // if (product.image) {
    //   const filePath = path.join("uploads", product.image);
    //   if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    // }

    // await product.remove();
    // return res.json({ message: "deleted successfully" });

    // } catch (error) {
    //     res.status(500).json({ error: error.message });
    // }



 //third code
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    // Delete image file if exists
    if (product.image) {
      const filePath = path.join("uploads", product.image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete product
    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

 