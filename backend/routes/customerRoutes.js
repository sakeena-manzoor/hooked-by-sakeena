import express from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  checkoutController,
  feedbackController,
  getCheckoutsController,
  getCustomersController,
  getFeedbackController,
  loginController,
  signupController,
} from "../controllers/customer_controller.js";

const router = express.Router();

router.get("/", authenticate, authorize("admin"), getCustomersController);
router.post("/signup", signupController);
router.post("/login", loginController);
router.get("/checkout", authenticate, authorize("admin"), getCheckoutsController);
router.post("/checkout", authenticate, authorize("customer"), checkoutController);
router.get("/feedback", authenticate, authorize("admin"), getFeedbackController);
router.post("/feedback", authenticate, authorize("customer"), feedbackController);

export default router;
