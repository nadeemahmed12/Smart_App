import db from "../../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, Sales } = db;

// 🧩 API 1 — Get All Super Distributor Stock (for Admin)
export const getAdminStockReport = async (req, res) => {
  try {
    // 🔹 Step 1: Get all Super Distributors
    const superDistributors = await User.findAll({
      where: { role: "superdistributor" },
      attributes: ["id", "name", "company_name", "mobile", "address"],
    });

    const stockData = [];

    // 🔹 Step 2: Loop through each SuperDistributor to calculate stock
    for (const sd of superDistributors) {
      // 🔸 Count Smart and Ultra keys available from KeysInventory
      const smartKeys = await KeysInventory.count({
        where: { user_id: sd.id, keyType: "smart", status: "available" },
      });

      const ultraKeys = await KeysInventory.count({
        where: { user_id: sd.id, keyType: "ultra", status: "available" },
      });

      // 🔸 Find last purchase date from Sales (latest credited transaction)
      const lastPurchase = await Sales.findOne({
        where: {
          super_distributor_id: sd.id,
          transaction_type: "credited",
        },
        order: [["createdAt", "DESC"]],
        attributes: ["date"],
      });

      // 🔸 Push formatted data
      stockData.push({
        super_distributor_id: sd.id,
        name: sd.name,
        company: sd.company_name,
        mobile: sd.mobile,
        address: sd.address,
        smart_keys: smartKeys || 0,
        ultra_keys: ultraKeys || 0,
        last_purchase: lastPurchase ? lastPurchase.date : "N/A",
        action: "View",
      });
    }

    return res.status(200).json(stockData);
  } catch (error) {
    console.error("❌ Error fetching Admin Stock Report:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
