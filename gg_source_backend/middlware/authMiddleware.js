import jwt from "jsonwebtoken";
import db from "../models/index.js"

const { User } = db;

export const authMiddleware = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer TOKEN

  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }

    // Optional: fetch full user data
    req.userDetails = await User.findByPk(decoded.id);

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
