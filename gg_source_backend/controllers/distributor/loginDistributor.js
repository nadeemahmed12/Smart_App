import db from "../../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const { User } = db;

export const loginDistributor = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    // 🔹 Check if user exists and has distributor role
    const user = await User.findOne({ where: { mobile, role: "distributor" } });

    if (!user) {
      return res.status(404).json({ message: "Distributor not found" });
    }

    // 🔹 Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 🔹 Generate JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        company:user.company_name,
        email: user.email,
        role: user.role
      },
    });
  } catch (error) {
    console.error("Error logging in distributor:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
