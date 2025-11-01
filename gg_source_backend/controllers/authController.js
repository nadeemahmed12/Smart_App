import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db  from "../models/index.js"; // Sequelize models
const { User } = db;

// Login API
export const login = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password)
      return res.status(400).json({ message: "Mobile and password required" });

    // 1️⃣ Find user by mobile
    const user = await User.findOne({ where: { mobile } });
    if (!user)
      return res.status(401).json({ message: "Invalid mobile or password" });

    // 2️⃣ Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid mobile or password" });

    // 3️⃣ Generate JWT
    const payload = { id: user.id, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
        company_name: user.company_name,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
