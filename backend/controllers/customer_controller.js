import bcrypt from "bcryptjs";
import Checkout from "../models/checkout.js";
import Customer from "../models/customer.js";
import Feedback from "../models/feedback.js";
import { signAccessToken } from "../utils/tokens.js";

export async function signupController(req, res) {
  try {
    const hashedPassword = await bcrypt.hash(req.body.signupPassword, 10);
    const customer = await Customer.create({
      signupName: req.body.signupName,
      signupEmail: req.body.signupEmail.toLowerCase(),
      signupPassword: hashedPassword,
    });

    return res.status(201).json({ message: "Account created successfully", id: customer._id });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    console.error("Error creating customer account:", error);
    return res.status(500).json({ message: "Failed to create account" });
  }
}

export async function getCustomersController(req, res) {
  try {
    const customers = await Customer.find().select("signupName signupEmail");
    return res.json(customers);
  } catch (error) {
    console.error("Error loading customers:", error);
    return res.status(500).json({ message: "Failed to load customers" });
  }
}

export async function loginController(req, res) {
  try {
    const customer = await Customer.findOne({ signupEmail: req.body.loginEmail.toLowerCase() });

    if (!customer) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const loginPassword = req.body.loginPassword;
    if (typeof loginPassword !== "string") {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const hasLegacyPassword = !/^\$2[aby]\$\d{2}\$/.test(customer.signupPassword);
    const passwordMatches = hasLegacyPassword
      ? customer.signupPassword === loginPassword
      : await bcrypt.compare(loginPassword, customer.signupPassword);

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (hasLegacyPassword) {
      customer.signupPassword = await bcrypt.hash(loginPassword, 10);
      await customer.save();
    }

    const token = signAccessToken(customer, "customer");
    return res.json({
      message: "Login successful",
      token,
      role: "customer",
      name: customer.signupName,
    });
  } catch (error) {
    console.error("Error logging in customer:", error);
    return res.status(500).json({ message: "Failed to log in" });
  }
}

export async function getCheckoutsController(req, res) {
  try {
    const checkouts = await Checkout.find();
    return res.json(checkouts);
  } catch (error) {
    console.error("Error loading checkouts:", error);
    return res.status(500).json({ message: "Failed to load checkouts" });
  }
}

export async function checkoutController(req, res) {
  try {
    const checkout = await Checkout.create(req.body);
    return res.status(201).json(checkout);
  } catch (error) {
    console.error("Error saving checkout:", error);
    return res.status(500).json({ message: "Failed to confirm checkout" });
  }
}

export async function getFeedbackController(req, res) {
  try {
    const feedback = await Feedback.find();
    return res.json(feedback);
  } catch (error) {
    console.error("Error loading feedback:", error);
    return res.status(500).json({ message: "Failed to load feedback" });
  }
}

export async function feedbackController(req, res) {
  try {
    const feedback = await Feedback.create(req.body);
    return res.status(201).json(feedback);
  } catch (error) {
    console.error("Error saving feedback:", error);
    return res.status(500).json({ message: "Failed to submit feedback" });
  }
}
