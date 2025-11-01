// controllers/admin/dealerStock.js
import db from "../../../models/index.js";
const { KeysInventory, User } = db;
import { Op } from "sequelize";

export const getDealerStock = async (req, res) => {
  try {
    const { distributorId } = req.params;

    // ✅ Find all Dealers under this Distributor
    const dealers = await User.findAll({
      where: { parent_id: distributorId, role: "dealer" },
      attributes: ["id", "name", "company_name", "mobile", "address"],
    });

    if (!dealers.length) {
      return res.status(200).json([]);
    }

    const dealerIds = dealers.map((d) => d.id);

    // ✅ Fetch key data for these dealers
    const keyData = await KeysInventory.findAll({
      where: {
        user_id: { [Op.in]: dealerIds },
      },
      attributes: ["user_id", "keyType", "status", "createdAt"],
    });

    // ✅ Group key stats per dealer
    const grouped = {};

    keyData.forEach((item) => {
      const id = item.user_id;
      if (!grouped[id]) {
        grouped[id] = {
          dealer_id: id,
          smartKeys: 0,
          smartFreeKeys: 0,
          ultraSmartKeys: 0,
          ultraSmartFreeKeys: 0,
          lastPurchase: item.createdAt ? item.createdAt.toISOString().split("T")[0] : "",
        };
      }

      if (item.keyType === "smart") {
        if (item.status === "available") grouped[id].smartKeys++;
        else grouped[id].smartFreeKeys++;
      } else if (item.keyType === "ultra") {
        if (item.status === "available") grouped[id].ultraSmartKeys++;
        else grouped[id].ultraSmartFreeKeys++;
      }
    });

    // ✅ Merge dealer info + stock info
    const result = dealers.map((dealer) => ({
      name: dealer.name,
      company: dealer.company_name,
      mobile: dealer.mobile,
      address: dealer.address,
      smartKeys: grouped[dealer.id]?.smartKeys || 0,
      smartFreeKeys: grouped[dealer.id]?.smartFreeKeys || 0,
      ultraSmartKeys: grouped[dealer.id]?.ultraSmartKeys || 0,
      ultraSmartFreeKeys: grouped[dealer.id]?.ultraSmartFreeKeys || 0,
      lastPurchase: grouped[dealer.id]?.lastPurchase || "N/A",
    }));

    res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching dealer stock:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
