import bcrypt from "bcryptjs";
import Admin from "../models/admin.js";
import { signAccessToken } from "../utils/tokens.js";

export async function adminLoginController(req, res) {
  const adminEmail = req.body?.adminEmail?.trim().toLowerCase();
  const adminPassword = req.body?.adminPassword;

  if (!adminEmail || typeof adminPassword !== "string" || !adminPassword) {
    return res.status(400).json({ message: "Admin email and password are required" });
  }

  try {
    const admin = await Admin.findOne({ adminEmail });
    if (!admin || !(await bcrypt.compare(adminPassword, admin.adminPassword))) {
      return res.status(401).json({ message: "Invalid admin email or password" });
    }

    return res.json({
      message: "Admin login successful",
      token: signAccessToken(admin, "admin"),
      role: "admin",
      adminEmail: admin.adminEmail,
    });
  } catch (error) {
    console.error("Error logging in admin:", error);
    return res.status(500).json({ message: "Failed to log in" });
  }
}
