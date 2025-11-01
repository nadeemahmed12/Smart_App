import db from "../../models/index.js";
import { Op } from "sequelize";

const { KeysInventory, ActivationLogs, SuperDistributorInfo, User } = db;

export const superDistributorDashboard = async (req, res) => {
  try {
    const superDistributorId = req.user.id; // middleware se user ka ID milta hai
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // ✅ Fetch super distributor info (name + company)
    const superDistributor = await User.findByPk(superDistributorId, {
      attributes: ["name", "company_name"],
    });

    // ✅ Available Smart Keys count
    const availableSmartKeys = await KeysInventory.count({
      where: {
        super_distributor_id: superDistributorId,
        keyType: "smart",
        status: "available",
      },
    });

    // ✅ Available Ultra Smart Keys count
    const availableUltraSmartKeys = await KeysInventory.count({
      where: {
        super_distributor_id: superDistributorId,
        keyType: "ultra",
        status: "available",
      },
    });

    // ✅ Today’s Smart Activations
    const todaysActivationSmartKeys = await ActivationLogs.count({
      where: {
        super_distributor_id: superDistributorId,
        keyType: "smart",
        createdAt: { [Op.gte]: today },
      },
    });

    // ✅ Today’s Ultra Smart Activations
    const todayActivationUltraSmartKeys = await ActivationLogs.count({
      where: {
        super_distributor_id: superDistributorId,
        keyType: "ultra",
        createdAt: { [Op.gte]: today },
      },
    });

    // ✅ Response with minimal change
    res.status(200).json({
      userName: superDistributor.name || "Super Distributor",
      company: superDistributor.company_name || "Unknown Company",
      availableSmartKeys,
      availableUltraSmartKeys,
      todaysActivationSmartKeys,
      todayActivationUltraSmartKeys,
    });
  } catch (error) {
    console.error("Error fetching Super Distributor dashboard:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
