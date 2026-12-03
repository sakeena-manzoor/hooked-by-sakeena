import express from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  createOrderController,
  getOrdersController,
  updateDeliveryStatusController,
  updateOrderStatusController,
} from "../controllers/order_controller.js";

const router = express.Router();

router.post("/", createOrderController);
router.get("/", authenticate, authorize("admin", "rider", "customer"), getOrdersController);
router.patch("/:id/delivery-status", authenticate, authorize("admin", "rider"), updateDeliveryStatusController);
router.patch("/:id/status", authenticate, authorize("admin"), updateOrderStatusController);

export default router;
