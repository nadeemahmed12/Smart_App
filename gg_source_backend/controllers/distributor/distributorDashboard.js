import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, ActivationLogs } = db;

export const distributorDashboard = async (req, res) => {
  try {
    const userId = req.user.id; // JWT se logged-in user id

    // ✅ Available Keys (Smart + Ultra)
    const availableSmartKeys = await KeysInventory.sum("availableKeys", {
      where: { super_distributor_id: userId, keyType: "smart" },
    }) || 0;

    const availableUltraSmartKeys = await KeysInventory.sum("availableKeys", {
      where: { super_distributor_id: userId, keyType: "ultra" },
    }) || 0;

    // ✅ Today's Activations
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todaysActivationSmartKeys = await ActivationLogs.count({
      where: {
        super_distributor_id: userId,
        keyType: "smart",
        createdAt: { [Op.gte]: todayStart },
      },
    }) || 0;

    const todayActivationUltraSmartKeys = await ActivationLogs.count({
      where: {
        super_distributor_id: userId,
        keyType: "ultra",
        createdAt: { [Op.gte]: todayStart },
      },
    }) || 0;

    // ✅ Fetch logged-in user info (name + company)
    const user = await User.findByPk(userId, {
      attributes: ["name", "company_name"],
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Response
    res.status(200).json({
      userName: user.name,
      company: user.company_name || "Unknown Company",
      availableSmartKeys,
      availableUltraSmartKeys,
      todaysActivationSmartKeys,
      todayActivationUltraSmartKeys,
    });

  } catch (error) {
    console.error("Error fetching distributor dashboard:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
