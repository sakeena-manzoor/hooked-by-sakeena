import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/admin.js";

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!process.env.MONGODB_URI || !adminEmail || !adminPassword) {
    throw new Error("MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD must be set");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const existingAdmin = await Admin.findOne({ adminEmail });
  if (existingAdmin) {
    const passwordMatches = await bcrypt.compare(adminPassword, existingAdmin.adminPassword);
    if (!passwordMatches) {
      existingAdmin.adminPassword = await bcrypt.hash(adminPassword, 10);
      await existingAdmin.save();
    }
    console.log("Admin account is ready");
    return;
  }

  await Admin.create({
    adminEmail,
    adminPassword: await bcrypt.hash(adminPassword, 10),
  });
  console.log("Admin account created");
}

try {
  await seedAdmin();
} catch (error) {
  console.error("Admin seeding failed:", error);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState) {
    await mongoose.disconnect();
  }
}
