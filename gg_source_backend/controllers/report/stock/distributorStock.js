import db from "../../../models/index.js";
const { KeysInventory, User } = db;
import { Op } from "sequelize";

export const getDistributorStock = async (req, res) => {
  try {
    const { superDistributorId } = req.params;

    const distributors = await User.findAll({
      where: { parent_id: superDistributorId, role: "distributor" },
      attributes: ["id", "name", "company_name", "mobile", "address"],
    });

    if (!distributors.length) return res.status(200).json([]);

    const distributorIds = distributors.map((d) => d.id);

    const keyData = await KeysInventory.findAll({
      where: { user_id: { [Op.in]: distributorIds } },
      attributes: ["user_id", "keyType", "status", "createdAt"],
    });

    const grouped = {};

    keyData.forEach((item) => {
      const id = item.user_id;
      if (!grouped[id]) {
        grouped[id] = {
          distributor_id: id,
          smartKeys: 0,
          ultraSmartKeys: 0,
          lastPurchase: item.createdAt
            ? item.createdAt.toISOString().split("T")[0]
            : "",
        };
      }

      // === CURRENT LOGIC: count ONLY available keys ===
      if (item.keyType === "smart" && item.status === "available") {
        grouped[id].smartKeys++;
      } else if (item.keyType === "ultra" && item.status === "available") {
        grouped[id].ultraSmartKeys++;
      }

      /* 
      // === ALTERNATIVE: if you want to count TOTAL keys regardless of status ===
      if (item.keyType === "smart") {
        grouped[id].smartKeys++;
      } else if (item.keyType === "ultra") {
        grouped[id].ultraSmartKeys++;
      }
      */
    });

    const result = distributors.map((dist) => ({
      name: dist.name,
      company: dist.company_name,
      mobile: dist.mobile,
      address: dist.address,
      smartKeys: grouped[dist.id]?.smartKeys || 0,
      ultraSmartKeys: grouped[dist.id]?.ultraSmartKeys || 0,
      lastPurchase: grouped[dist.id]?.lastPurchase || "N/A",
      action: "View",
    }));

    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching distributor stock:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
