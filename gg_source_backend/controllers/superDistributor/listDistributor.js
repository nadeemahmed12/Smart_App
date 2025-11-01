// controllers/superdistributor/listDistributorBySuper.js
import db from "../../models/index.js";

const { User } = db;

// ✅ Get all distributors under logged-in super distributor
export const listDistributorBySuper = async (req, res) => {
  try {
    const superId = req.user.id; // JWT middleware se milega

    // Fetch distributors where parent_id = logged-in super distributor's id
    const distributors = await User.findAll({
      where: { parent_id: superId, role: "distributor" },
      attributes: [
        "id",
        "name",
        "email",
        "mobile",
        "company_name",
        "country",
        "state",
        "city",
        "address",
        "is_active",
        "createdAt",
        "updatedAt",
      ],
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      message: "Distributors fetched successfully!",
      distributors,
    });
  } catch (error) {
    console.error("Error fetching distributors:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
