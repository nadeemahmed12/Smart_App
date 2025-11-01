import db from "../models/index.js";

export const getLoggedInUser = async (req, res) => {
  try {
    // `authMiddleware` ne verify karke `req.user` fill kiya hai
    const user = await db.User.findOne({
      where: { id: req.user.id },
      attributes: ["id", "name", "email", "role", "mobile", "company_name", "is_active"]
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Server error" });
  }
};
