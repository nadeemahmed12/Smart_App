import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, ActivationLogs, KeyRemovalLogs } = db;

export const dealerDashboard = async (req, res) => {
  try {
    const dealerId = req.user.id; // ✅ JWT se logged-in dealer ID milti hai

    // ✅ Available Smart & Ultra Smart Keys
    const availableSmartKeys =
      (await KeysInventory.sum("available_keys", {
        where: { dealer_id: dealerId, key_type: "smart" },
      })) || 0;

    const availableUltraSmartKeys =
      (await KeysInventory.sum("available_keys", {
        where: { dealer_id: dealerId, key_type: "ultrasmart" },
      })) || 0;

    // ✅ Today's Activations (Smart & Ultra)
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todaysActivationSmartKeys =
      (await ActivationLogs.count({
        where: {
          dealer_id: dealerId,
          key_type: "smart",
          createdAt: { [Op.gte]: todayStart },
        },
      })) || 0;

    const todayActivationUltraSmartKeys =
      (await ActivationLogs.count({
        where: {
          dealer_id: dealerId,
          key_type: "ultra",
          createdAt: { [Op.gte]: todayStart },
        },
      })) || 0;

    // ✅ Total Removed Keys (from KeyRemovalLogs)
    const totalSmartKeysRemove =
      (await KeyRemovalLogs.sum("quantity_removed", {
        where: {
          dealer_id: dealerId,
          key_type: "smart",
        },
      })) || 0;

    const totalUltraSmartKeysRemove =
      (await KeyRemovalLogs.sum("quantity_removed", {
        where: {
          dealer_id: dealerId,
          key_type: "ultra",
        },
      })) || 0;

    const totalRemoveKeys = totalSmartKeysRemove + totalUltraSmartKeysRemove;

    // ✅ Active Keys (approx. remaining)
    const activeKeys =
      availableSmartKeys +
      availableUltraSmartKeys -
      (todaysActivationSmartKeys + todayActivationUltraSmartKeys);

    // ✅ Fetch dealer info
    const dealer = await User.findByPk(dealerId, {
      attributes: ["name", "company_name"],
    });

    if (!dealer)
      return res.status(404).json({ message: "Dealer not found" });

    // ✅ Final Response (Perfectly Mapped to Frontend)
    res.status(200).json({
      userName: dealer.name,
      company: dealer.company_name || "Unknown Company",
      availableSmartKeys,
      availableUltraSmartKeys,
      todaysActivationSmartKeys,
      todayActivationUltraSmartKeys,
      activeKeys,
      totalSmartKeysRemove,
      totalUltraSmartKeysRemove,
      totalRemoveKeys,
    });
  } catch (error) {
    console.error("Error fetching dealer dashboard:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
