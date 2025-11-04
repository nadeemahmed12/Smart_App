import db from "../../models/index.js";
const { User, KeysInventory } = db;

export const getAllDistributors = async (req, res) => {
  try {
    const distributors = await User.findAll({
      where: { role: "distributor" },
      attributes: [
        "id",
        "name",
        "mobile",
        "email",
        "company_name",
        "dob",
        "is_active",
        "parent_id",
      ],
      include: [
        {
          model: User,
          as: "parent", // super distributor
          attributes: ["id", "name"],
        },
        {
          model: KeysInventory,
          as: "KeysInventories",
          attributes: ["key_type", "available_keys"],
        },
      ],
      order: [["id", "ASC"]],
    });

    if (!distributors.length) {
      return res.status(404).json({ message: "No distributors found" });
    }

    // ✅ Calculate Smart and Ultra Smart Keys for each distributor
    const formatted = distributors.map((dist) => {
      let smartKeys = 0;
      let ultraSmartKeys = 0;

      dist.KeysInventories?.forEach((key) => {
        if (key.key_type === "smart") smartKeys += key.available_keys;
        if (key.key_type === "ultrasmart") ultraSmartKeys += key.available_keys;
      });

      return {
        id: dist.id,
        name: dist.name,
        mobile: dist.mobile,
        email: dist.email,
        company_name: dist.company_name,
        dob: dist.dob,
        is_active: dist.is_active,
        super_distributor: dist.parent?.name || "N/A",
        smartKeys,
        ultraSmartKeys,
      };
    });

    return res.status(200).json({
      message: "Distributors fetched successfully",
      data: formatted,
    });
  } catch (error) {
    console.error("Error fetching distributors:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
