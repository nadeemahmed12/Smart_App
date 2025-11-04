import bcrypt from "bcrypt";
import db from "../../models/index.js";
import { Op } from "sequelize";

const { User } = db;

export const addDistributorBySuper = async (req, res) => {
  try {
    const superId = req.user.id;
    const {
      name,
      email,
      mobile,
      company_name,
      password,
      confirmPassword,
      country,
      state,
      city,
      address,
      dob,         // ✅ added
      gst,         // ✅ added
      status,
    } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // ✅ Check if email or mobile already exists
    const existingUser = await User.findOne({
      where: { [Op.or]: [{ email }, { mobile }] },
    });

    if (existingUser) {
      return res.status(400).json({
        message:
          existingUser.email === email
            ? "Email already exists"
            : "Mobile already exists",
      });
    }

    // ✅ Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // ✅ Create distributor with DOB + GST
    const distributor = await User.create({
      name,
      email,
      mobile,
      company_name,
      password: hashedPassword,
      role: "distributor",
      parent_id: superId,
      country,
      state,
      city,
      address,
      dob: dob || null,     // ✅ added
      gst: gst || null,     // ✅ added
      is_active:true,
    });

    res.status(201).json({
      message: "Distributor added successfully!",
      distributor,
    });
  } catch (error) {
    console.error("Error adding distributor:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
