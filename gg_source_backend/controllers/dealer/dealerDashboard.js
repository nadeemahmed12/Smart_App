import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, ActivationLogs } = db;

export const dealerDashboard = async (req, res) => {
  try {
    const dealerId = req.user.id; // JWT se logged-in dealer

    // ✅ Available Keys for Dealer
    const availableSmartKeys = await KeysInventory.sum("availableKeys", {
      where: { dealer_id: dealerId, keyType: "smart" },
    }) || 0;

    const availableUltraSmartKeys = await KeysInventory.sum("availableKeys", {
      where: { dealer_id: dealerId, keyType: "ultra" },
    }) || 0;

    // ✅ Today's Activations
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todaysActivationSmartKeys = await ActivationLogs.count({
      where: {
        activated_by: dealerId,
        keyType: "smart",
        createdAt: { [Op.gte]: todayStart },
      },
    }) || 0;

    const todayActivationUltraSmartKeys = await ActivationLogs.count({
      where: {
        activated_by: dealerId,
        keyType: "ultra",
        createdAt: { [Op.gte]: todayStart },
      },
    }) || 0;

    // ✅ Active Keys (Total assigned - activated)
    const activeSmartKeys = availableSmartKeys - todaysActivationSmartKeys;
    const activeUltraSmartKeys = availableUltraSmartKeys - todayActivationUltraSmartKeys;
    const activeKeys = activeSmartKeys + activeUltraSmartKeys;

    // ✅ Fetch dealer info
    const dealer = await User.findByPk(dealerId, {
      attributes: ["name", "company_name"],
    });

    if (!dealer) return res.status(404).json({ message: "Dealer not found" });

    res.status(200).json({
      userName: dealer.name,
      company: dealer.company_name || "Unknown Company",
      availableSmartKeys,
      availableUltraSmartKeys,
      todaysActivationSmartKeys,
      todayActivationUltraSmartKeys,
      activeKeys,
    });
  } catch (error) {
    console.error("Error fetching dealer dashboard:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
