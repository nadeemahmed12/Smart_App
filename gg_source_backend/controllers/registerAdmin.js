import express from "express";
import db from "../models/index.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.get("/createadmin", async (req, res) => {
  try {
    // ✅ Step 1: Hash password securely
    const hashedPassword = await bcrypt.hash("12345", 10);

    // ✅ Step 2: Create admin in DB
    const admin = await db.User.create({
      name: "Admin",
      email: "admin123@gmail.com",
      role: "admin",
      parent_id: null,
      company_name: "SmartKey Global",
      mobile: "9045922846",
      country: "India",
      state: "Uttar Pradesh",
      city: "Noida",
      address: "Office No-104, G-39, G-Block Sector 63, Noida-201301",
      dob: "1990-01-01",
      password: hashedPassword,
    });

    // ✅ Step 3: Respond success
    res.status(201).json({
      message: "✅ Admin created successfully!",
      data: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        city: admin.city,
      },
    });
  } catch (err) {
    console.error("❌ Error creating admin:", err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
