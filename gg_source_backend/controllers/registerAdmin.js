import express from "express";
import db from "../models/index.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.get("/createadmin", async (req, res) => {
  try {
    const hashed = await bcrypt.hash("admin123", 10);
    const admin = await db.User.create({
      name: "Admin",
      email: "admin@test.com",
      mobile: "9999",
      password: hashed,
      role: "admin",
      is_active: true,
    });
    res.json({ message: "Admin created", admin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
