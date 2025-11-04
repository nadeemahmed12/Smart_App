// controllers/superdistributor/listDistributorBySuper.js
import db from "../../models/index.js";

const { User } = db;

export const listDistributorBySuper = async (req, res) => {
  try {
    const superId = req.user.id; // JWT middleware se aata hai

    // ✅ Fetch distributors under this super distributor
    const distributors = await User.findAll({
      where: {
        parent_id: superId,
        role: "distributor",
      },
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
        "dob",
        "gst",           // ✅ added field
        "is_active",
        "createdAt",
        "updatedAt",
      ],
      order: [["createdAt", "DESC"]],
    });

    // ✅ If no distributors found
    if (!distributors.length) {
      return res.status(200).json({
        message: "No distributors found under this Super Distributor",
        distributors: [],
      });
    }

    // ✅ Success response
    return res.status(200).json({
      message: "Distributors fetched successfully!",
      totalDistributors: distributors.length,
      distributors,
    });

  } catch (error) {
    console.error("❌ Error fetching distributors:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
