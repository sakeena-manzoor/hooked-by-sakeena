import express from "express";
import {
  getDeliveryIssuesController,
  reportIssueController,
  riderLoginController,
  riderSignupController,
} from "../controllers/rider_controller.js";
import {
  getOrdersController,
  updateDeliveryStatusController,
} from "../controllers/order_controller.js";
import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", riderSignupController);
router.post("/login", riderLoginController);
router.get("/orders", authenticate, authorize("admin", "rider"), getOrdersController);
router.patch("/orders/:id/status", authenticate, authorize("rider"), updateDeliveryStatusController);
router.get("/report-issue", authenticate, authorize("admin"), getDeliveryIssuesController);
router.post("/report-issue", authenticate, authorize("rider"), reportIssueController);

export default router;
