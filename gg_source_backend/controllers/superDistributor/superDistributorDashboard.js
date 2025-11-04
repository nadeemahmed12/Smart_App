import db from "../../models/index.js";
import { Op } from "sequelize";

const { User, KeysInventory, ActivationLogs, KeyRemovalLogs } = db;

export const superDistributorDashboard = async (req, res) => {
  try {
    const superDistributorId = req.user.id; // From JWT
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // ✅ 1️⃣ Fetch SuperDistributor Info
    const superDistributor = await User.findByPk(superDistributorId, {
      attributes: ["name", "company_name"],
    });

    // ✅ 2️⃣ Total Distributors under this SuperDistributor
    const distributors = await User.findAll({
      where: { parent_id: superDistributorId, role: "distributor" },
      attributes: ["id"],
    });
    const distributorIds = distributors.map((d) => d.id);

    // ✅ 3️⃣ Total Dealers under all distributors
    const totalDealers = await User.count({
      where: { parent_id: { [Op.in]: distributorIds }, role: "dealer" },
    });

    // ✅ 4️⃣ Available Keys for SuperDistributor
    const availableSmartKeys = await KeysInventory.sum("available_keys", {
      where: {
        super_distributor_id: superDistributorId,
        key_type: "smart",
      },
    });

    const availableUltraSmartKeys = await KeysInventory.sum("available_keys", {
      where: {
        super_distributor_id: superDistributorId,
        key_type: "ultra",
      },
    });

    // ✅ 5️⃣ Today’s Activations (for all dealers under this SuperDistributor)
    const todaysActivationSmartKeys = await ActivationLogs.sum("quantity", {
      where: {
        super_distributor_id: superDistributorId,
        key_type: "smart",
        created_at: { [Op.gte]: today },
      },
    });

    const todayActivationUltraSmartKeys = await ActivationLogs.sum("quantity", {
      where: {
        super_distributor_id: superDistributorId,
        key_type: "ultra",
        created_at: { [Op.gte]: today },
      },
    });

    // ✅ 6️⃣ Keys Removed (Smart & Ultra)
    const totalSmartKeysRemove = await KeyRemovalLogs.sum("quantity_removed", {
      where: {
        key_type: "smart",
        dealer_id: { [Op.ne]: null }, // only from dealers
      },
      include: [
        {
          model: User,
          as: "Dealer",
          where: {
            parent_id: { [Op.in]: distributorIds },
          },
          attributes: [],
        },
      ],
    });

    const totalUltraSmartKeysRemove = await KeyRemovalLogs.sum("quantity_removed", {
      where: {
        key_type: "ultra",
        dealer_id: { [Op.ne]: null },
      },
      include: [
        {
          model: User,
          as: "Dealer",
          where: {
            parent_id: { [Op.in]: distributorIds },
          },
          attributes: [],
        },
      ],
    });

    const totalRemoveKeys =
      (totalSmartKeysRemove || 0) + (totalUltraSmartKeysRemove || 0);

    // ✅ 7️⃣ Total Distributors count
    const totalDistributors = distributors.length;

    // ✅ Final Response
    res.status(200).json({
      userName: superDistributor?.name || "Super Distributor",
      company: superDistributor?.company_name || "Unknown Company",
      totalDistributors,
      totalDealers,
      availableSmartKeys: availableSmartKeys || 0,
      availableUltraSmartKeys: availableUltraSmartKeys || 0,
      todaysActivationSmartKeys: todaysActivationSmartKeys || 0,
      todayActivationUltraSmartKeys: todayActivationUltraSmartKeys || 0,
      totalSmartKeysRemove: totalSmartKeysRemove || 0,
      totalUltraSmartKeysRemove: totalUltraSmartKeysRemove || 0,
      totalRemoveKeys,
    });
  } catch (error) {
    console.error("❌ Error fetching Super Distributor dashboard:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
