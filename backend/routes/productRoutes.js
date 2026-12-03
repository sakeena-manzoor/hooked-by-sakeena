import express from "express";
import {
  deleteProductController,
  getProductsController,
  productController,
  updateProductController,
} from "../controllers/product_controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, authorize("admin"), productController);
router.get("/", getProductsController);
router.patch("/:id", authenticate, authorize("admin"), updateProductController);
router.delete("/:id", authenticate, authorize("admin"), deleteProductController);

export default router;