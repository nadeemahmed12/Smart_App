import db from "../../models/index.js";
import jwt from "jsonwebtoken";

export const impersonateSuperDistributor = async (req, res) => {
  try {
    const { superDistributorId } = req.params;

    // ✅ Ensure only admin can impersonate
    const currentUser = req.user;
    if (currentUser.role !== "admin") {
      return res.status(403).json({ message: "Only admin can impersonate" });
    }

    // ✅ Find target user (superdistributor)
    const user = await db.User.findOne({
      where: { id: superDistributorId, role: "superdistributor" },
      attributes: ["id", "name", "email", "role"], // <-- important
    });

    if (!user)
      return res.status(404).json({ message: "Super Distributor not found" });

    // ✅ Generate new token (include full role info)
    const token = jwt.sign(
      { id: user.id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    // ✅ Send role & user back
    res.json({
      message: `Impersonation as ${user.role} successful`,
      token,
      user, // <-- frontend can store and verify
    });
  } catch (err) {
    console.error("Error impersonating super distributor:", err);
    res.status(500).json({ message: "Server error" });
  }
};
