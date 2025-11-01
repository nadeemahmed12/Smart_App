// controllers/superdistributor/addDistributorBySuper.js
import bcrypt from "bcrypt";
import db from "../../models/index.js";

const { User } = db;

// ✅ Add distributor under logged-in SuperDistributor
export const addDistributorBySuper = async (req, res) => {
  try {
    const superId = req.user.id; // JWT middleware se milega
    const {
      name,
      email,
      mobile,
      company,
      password,
      confirmPassword,
      country,
      state,
      city,
      address,
      status,
    } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const distributor = await User.create({
      name,
      email,
      mobile,
      company_name: company,
      password: hashedPassword,
      role: "distributor",
      parent_id: superId, // important: linked to super distributor
      country,
      state,
      city,
      address,
      is_active: status === "Active" ? true : false,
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
