//  import express from "express";
//  import multer from "multer";
// import path from "path";

// import { createProduct, getProducts, updateProduct, deleteProduct } from "../controllers/productController.js";

// const router = express.Router();

// // Configure multer storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => {
//     const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname);
//     cb(null, unique + ext);
//   },
// });

// // Optional: file filter to allow only images
// const fileFilter = (req, file, cb) => {
//   if (/image\/(jpeg|png|jpg|webp)/.test(file.mimetype)) cb(null, true);
//   else cb(new Error("Only image files are allowed"), false);
// };

// const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB


// router.post("/", upload.single("image"), createProduct);
// router.get("/", getProducts);
// router.put("/:id", upload.single("image"), updateProduct);
// router.delete("/:id", deleteProduct);

// export default router;

import express from "express";
import multer from "multer";
import path from "path";
import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct
} from "../controllers/productController.js";

const router = express.Router();

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

// Optional: file filter to allow only images
const fileFilter = (req, file, cb) => {
  if (/image\/(jpeg|png|jpg|webp)/.test(file.mimetype)) cb(null, true);
  else cb(new Error("Only image files are allowed"), false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB

// Routes
router.post("/", upload.single("image"), createProduct);
router.get("/", getProducts);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
