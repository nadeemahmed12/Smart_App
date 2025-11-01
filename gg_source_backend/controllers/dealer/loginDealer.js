import db from "../../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const { User } = db;

export const loginDealer = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await User.findOne({ where: { mobile, role: "dealer" } });
    if (!user) {
      return res.status(404).json({ message: "Dealer not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Dealer login successful!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error logging in dealer:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
