import db from "../../models/index.js";
import { Op } from "sequelize";

const { KeysInventory, ActivationLogs, KeyRemovalLogs, User } = db;

export const adminDashboard = async (req, res) => {
  try {
    // 0️⃣ Fetch admin info
    const adminUser = await User.findByPk(req.user.id, {
      attributes: ["name", "company_name"],
    });

    // 1️⃣ Smart and Ultra keys
    const smartKeys = await KeysInventory.sum("available_keys", {
      where: { key_type: "smart" },
    });
    const ultraSmartKeys = await KeysInventory.sum("available_keys", {
      where: { key_type: "ultra" },
    });

    // 2️⃣ Today's activations
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayActivations = await ActivationLogs.findAll({
      where: { createdAt: { [Op.gte]: today } },
      attributes: ["key_type", "quantity"],
    });

    let todayActivationSmartKeys = 0;
    let todayActivationUltraSmartKeys = 0;

    todayActivations.forEach((log) => {
      if (log.key_type === "smart") todayActivationSmartKeys += log.quantity;
      if (log.key_type === "ultra")
        todayActivationUltraSmartKeys += log.quantity;
    });

    // 3️⃣ Total sales
    const totalActivations = await ActivationLogs.findAll({
      attributes: ["key_type", "quantity"],
    });

    let totalSaleSmartKeys = 0;
    let totalSaleUltraSmartKeys = 0;

    totalActivations.forEach((log) => {
      if (log.key_type === "smart") totalSaleSmartKeys += log.quantity;
      if (log.key_type === "ultra") totalSaleUltraSmartKeys += log.quantity;
    });

    // 4️⃣ Total removed keys
    const totalSmartKeysRemove = await KeyRemovalLogs.sum("quantity_removed", {
      where: { key_type: "smart" },
    });

    const totalUltraSmartKeysRemove = await KeyRemovalLogs.sum(
      "quantity_removed",
      {
        where: { key_type: "ultra" },
      }
    );

    const totalRemoveKeys =
      (totalSmartKeysRemove || 0) + (totalUltraSmartKeysRemove || 0);

    // 5️⃣ Users count
    const totalSupers = await User.count({
      where: { role: "superdistributor" },
    });
    const totalDistributors = await User.count({
      where: { role: "distributor" },
    });
    const totalDealers = await User.count({ where: { role: "dealer" } });
    const totalActiveClients = await User.count({
      where: { role: "dealer", is_active: true },
    });

    // ✅ Response with minimal change (added name + company)
    res.status(200).json({
      userName: adminUser.name || "Admin",
      company: adminUser.company_name || "Unknown Company",
      availableSmartKeys: smartKeys || 0,
      availableUltraSmartKeys: ultraSmartKeys || 0,
      todayActivationSmartKeys,
      todayActivationUltraSmartKeys,
      totalActiveClients,
      totalSupers,
      totalDistributors,
      totalDealers,
      totalSaleSmartKeys,
      totalSaleUltraSmartKeys,
      totalSmartKeysRemove,
      totalUltraSmartKeysRemove,
      totalRemoveKeys: totalRemoveKeys || 0,
    });
  } catch (error) {
    console.error("Error fetching admin dashboard:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
