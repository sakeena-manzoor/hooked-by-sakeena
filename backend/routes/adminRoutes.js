import express from "express";
import { adminLoginController } from "../controllers/admin_controller.js";

const router = express.Router();

router.post("/login", adminLoginController);

export default router;
