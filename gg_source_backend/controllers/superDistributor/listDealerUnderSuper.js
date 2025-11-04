import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, DealerInfo } = db;

// ✅ List all dealers under this superdistributor
export const listDealersBySuper = async (req, res) => {
  try {
    const superId = req.user.id; // assuming JWT middleware sets req.user

    // 🔹 Step 1: Find all distributors under this super distributor
    const distributors = await User.findAll({
      where: {
        parent_id: superId,
        role: "distributor",
      },
      attributes: ["id", "name", "email"],
    });

    // If no distributors found
    if (distributors.length === 0) {
      return res.status(200).json({ dealers: [] });
    }

    const distributorIds = distributors.map((d) => d.id);

    // 🔹 Step 2: Find all dealers under these distributors
    const dealers = await User.findAll({
      where: {
        parent_id: { [Op.in]: distributorIds },
        role: "dealer",
      },
      include: [
        {
          model: DealerInfo,
          as: "DealerInfo",
          attributes: ["shop_name", "area", "max_devices", "distributor_id"],
        },
      ],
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
      ],
    });

    res.status(200).json({ dealers });
  } catch (error) {
    console.error("❌ Error fetching dealers:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
