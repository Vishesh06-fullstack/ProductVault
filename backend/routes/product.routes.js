import express from "express";
import {
  createProduct,
  getSingleProduct,
  getAllProducts,
  deleteProduct,
  updateProduct,
} from "../controller/product.controller.js";

const router = express.Router();

router.post("/", createProduct);
router.get("/:id", getSingleProduct);
router.get("/", getAllProducts);
router.delete("/:id", deleteProduct);
router.put("/:id", updateProduct);

export default router;
