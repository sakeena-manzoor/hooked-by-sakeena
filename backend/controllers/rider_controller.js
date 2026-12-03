import bcrypt from "bcryptjs";
import DeliveryIssue from "../models/deliveryIssue.js";
import Rider from "../models/rider.js";
import { signAccessToken } from "../utils/tokens.js";

export async function riderSignupController(req, res) {
  const riderId = req.body?.riderId?.trim();
  const riderPassword = req.body?.riderPassword;

  if (!riderId || typeof riderPassword !== "string" || !riderPassword) {
    return res.status(400).json({ message: "Rider ID and password are required" });
  }

  try {
    const hashedPassword = await bcrypt.hash(riderPassword, 10);
    const rider = await Rider.create({ riderId, riderPassword: hashedPassword });

    return res.status(201).json({ message: "Rider account created successfully", riderId: rider.riderId });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A rider account with this ID already exists" });
    }

    console.error("Error creating rider account:", error);
    return res.status(500).json({ message: "Failed to create rider account" });
  }
}

export async function riderLoginController(req, res) {
  try {
    const rider = await Rider.findOne({ riderId: req.body.riderId });

    if (!rider) {
      return res.status(401).json({ message: "Invalid rider ID or password" });
    }

    const loginPassword = req.body?.riderPassword;
    if (typeof loginPassword !== "string") {
      return res.status(401).json({ message: "Invalid rider ID or password" });
    }

    const hasLegacyPassword = !/^\$2[aby]\$\d{2}\$/.test(rider.riderPassword);
    const passwordMatches = hasLegacyPassword
      ? rider.riderPassword === loginPassword
      : await bcrypt.compare(loginPassword, rider.riderPassword);

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid rider ID or password" });
    }

    if (hasLegacyPassword) {
      rider.riderPassword = await bcrypt.hash(loginPassword, 10);
      await rider.save();
    }

    const token = signAccessToken(rider, "rider");
    return res.json({
      message: "Rider login successful",
      token,
      role: "rider",
      riderId: rider.riderId,
    });
  } catch (error) {
    console.error("Error logging in rider:", error);
    return res.status(500).json({ message: "Failed to log in" });
  }
}

export async function reportIssueController(req, res) {
  try {
    const issue = await DeliveryIssue.create(req.body);
    return res.status(201).json(issue);
  } catch (error) {
    console.error("Error saving delivery issue:", error);
    return res.status(500).json({ message: "Failed to submit report" });
  }
}

export async function getDeliveryIssuesController(req, res) {
  try {
    const issues = await DeliveryIssue.find();
    return res.json(issues);
  } catch (error) {
    console.error("Error loading delivery issues:", error);
    return res.status(500).json({ message: "Failed to load delivery issues" });
  }
}
