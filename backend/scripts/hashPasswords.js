import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Customer from "../models/customer.js";
import Rider from "../models/rider.js";

const isHashed = (value) =>
  typeof value === "string" && /^\$2[aby]\$\d{2}\$/.test(value);

async function hashCollection(name, model, passwordField) {
  const documents = await model.find();
  let hashed = 0;

  for (const document of documents) {
    const password = document[passwordField];
    if (!password || isHashed(password)) continue;

    document[passwordField] = await bcrypt.hash(password, 10);
    await document.save();
    hashed++;
  }

  console.log(`${name}: ${hashed} password(s) hashed`);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await hashCollection("Customers", Customer, "signupPassword");
  await hashCollection("Riders", Rider, "riderPassword");
  console.log("Password migration complete");
} catch (error) {
  console.error("Password migration failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
