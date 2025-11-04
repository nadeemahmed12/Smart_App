import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, ActivationLogs, KeyRemovalLogs } = db;

export const distributorDashboard = async (req, res) => {
  try {
    const distributorId = req.user.id; //

    // 🔹 1️⃣ Total Dealers under this distributor
    const totalDealers = await User.count({
      where: { parent_id: distributorId, role: "dealer" },
    });

    // 🔹 2️⃣ Available Smart & Ultra Smart Keys
    const availableSmartKeys =
      (await KeysInventory.sum("available_keys", {
        where: { user_id: distributorId, key_type: "smart" },
      })) || 0;

    const availableUltraSmartKeys =
      (await KeysInventory.sum("available_keys", {
        where: { user_id: distributorId, key_type: "ultra" },
      })) || 0;

    // 🔹 3️⃣ Today’s Activations (Smart + Ultra)
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todaysActivationSmartKeys =
      (await ActivationLogs.count({
        where: {
          distributor_id: distributorId,
          key_type: "smart",
          createdAt: { [Op.gte]: todayStart },
        },
      })) || 0;

    const todayActivationUltraSmartKeys =
      (await ActivationLogs.count({
        where: {
          distributor_id: distributorId,
          key_type: "ultra",
          createdAt: { [Op.gte]: todayStart },
        },
      })) || 0;

    // 🔹 4️⃣ Total Removed Smart Keys
    const totalSmartKeysRemove =
      (await KeyRemovalLogs.count({
        where: {
          distributor_id: distributorId,
          key_type: "smart",
        },
      })) || 0;

    // 🔹 5️⃣ Total Removed Ultra Smart Keys
    const totalUltraSmartKeysRemove =
      (await KeyRemovalLogs.count({
        where: {
          distributor_id: distributorId,
          key_type: "ultra",
        },
      })) || 0;

    // 🔹 6️⃣ Total Removed Keys
    const totalRemoveKeys = totalSmartKeysRemove + totalUltraSmartKeysRemove;

    // 🔹 7️⃣ Fetch distributor info
    const user = await User.findByPk(distributorId, {
      attributes: ["name", "company_name"],
    });

    if (!user) {
      return res.status(404).json({ message: "Distributor not found" });
    }

    // ✅ Response
    return res.status(200).json({
      message: "Distributor Dashboard Data Fetched Successfully!",
      userName: user.name,
      company: user.company_name || "Unknown Company",
      totalDealers,
      availableSmartKeys,
      availableUltraSmartKeys,
      todaysActivationSmartKeys,
      todayActivationUltraSmartKeys,
      totalSmartKeysRemove,
      totalUltraSmartKeysRemove,
      totalRemoveKeys,
    });
  } catch (error) {
    console.error("❌ Error fetching distributor dashboard:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
