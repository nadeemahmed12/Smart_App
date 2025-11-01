import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col } from "sequelize";

/**
 * 🔹 Get today's activation count for each Dealer under a Distributor
 */
export const getDealerActivationReport = async (req, res) => {
  try {
    const { distributorId } = req.params;
    if (!distributorId)
      return res.status(400).json({ error: "Distributor ID required" });

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Step 1: Get all dealers under this distributor
    const dealers = await User.findAll({
      where: { parent_id: distributorId, role: "dealer" },
      attributes: ["id", "name", "address", "mobile"],
      raw: true,
    });

    // Step 2: Activation count grouped by dealer
    const activationCounts = await ActivationLogs.findAll({
      attributes: [
        "dealer_id",
        [fn("COUNT", col("id")), "todaysActivation"],
      ],
      where: {
        distributor_id: distributorId,
        createdAt: {
          [Op.between]: [startOfDay, endOfDay],
        },
      },
      group: ["dealer_id"],
      raw: true,
    });

    // Step 3: Merge data
    const reportData = dealers.map((dealer) => {
      const match = activationCounts.find((a) => a.dealer_id === dealer.id);
      return {
        dealer_id: dealer.id,
        dealerName: dealer.name,
        address: dealer.address,
        mobile: dealer.mobile,
        todaysActivation: match ? match.todaysActivation : 0,
      };
    });

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching Dealer Activation Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
