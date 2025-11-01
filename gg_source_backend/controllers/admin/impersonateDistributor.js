import db from "../../models/index.js";
import jwt from "jsonwebtoken";

export const impersonateDistributor = async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Find the distributor
    const distributor = await db.User.findOne({
      where: { id, role: "distributor" },
      attributes: ["id", "name", "email", "role", "parent_id"],
    });

    if (!distributor) {
      return res.status(404).json({ message: "Distributor not found" });
    }

    // ✅ Generate JWT token for distributor
    const token = jwt.sign(
      {
        id: distributor.id,
        name: distributor.name,
        role: distributor.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      message: "Impersonation as Distributor successful",
      token,
      user: distributor,
    });
  } catch (error) {
    console.error("Error impersonating distributor:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
