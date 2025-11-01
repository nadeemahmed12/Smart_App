import db from "../../models/index.js";

const { User, DealerInfo } = db;

export const listDealersByDistributor = async (req, res) => {
  try {
    const distributorId = req.user.id;

    const dealers = await User.findAll({
      where: { parent_id: distributorId, role: "dealer" },
      include: [
        {
          model: DealerInfo,
          as: "DealerInfo", // ✅ alias should match association
        },
      ],
    });

    res.status(200).json({ dealers });
  } catch (error) {
    console.error("Error fetching dealers:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
