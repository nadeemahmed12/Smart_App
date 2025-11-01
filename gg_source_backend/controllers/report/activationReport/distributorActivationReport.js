import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col } from "sequelize";

/**
 * 🔹 Get today's activation count for each Distributor under a Super Distributor
 */
export const getDistributorActivationReport = async (req, res) => {
  try {
    const { superDistributorId } = req.params;
    if (!superDistributorId)
      return res.status(400).json({ error: "Super Distributor ID required" });

    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Step 1: Get all distributors under this super distributor
    const distributors = await User.findAll({
      where: { parent_id: superDistributorId, role: "distributor" },
      attributes: ["id", "name", "address", "mobile"],
      raw: true,
    });

    // Step 2: Activation count grouped by distributor
    const activationCounts = await ActivationLogs.findAll({
      attributes: [
        "distributor_id",
        [fn("COUNT", col("id")), "todaysActivation"],
      ],
      where: {
        super_distributor_id: superDistributorId,
        createdAt: {
          [Op.between]: [startOfDay, endOfDay],
        },
      },
      group: ["distributor_id"],
      raw: true,
    });

    // Step 3: Merge data
    const reportData = distributors.map((dist) => {
      const match = activationCounts.find(
        (a) => a.distributor_id === dist.id
      );
      return {
        distributor_id: dist.id,
        distributorName: dist.name,
        address: dist.address,
        mobile: dist.mobile,
        todaysActivation: match ? match.todaysActivation : 0,
        action: "View",
      };
    });

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching Distributor Activation Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
