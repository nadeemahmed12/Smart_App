import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col } from "sequelize";

/**
 * 🔹 Get today's activation count for each Super Distributor
 * Used in ActivationReport.jsx (Admin view)
 */
export const getActivationReport = async (req, res) => {
  try {
    // 🔹 Calculate "today"
    const today = new Date();
    const startOfDay = new Date(today.setHours(0, 0, 0, 0));
    const endOfDay = new Date(today.setHours(23, 59, 59, 999));

    // Step 1: Count activations done today — grouped by super distributor
    const activationCounts = await ActivationLogs.findAll({
      attributes: [
        "super_distributor_id",
        [fn("COUNT", col("id")), "todaysActivation"],
      ],
      where: {
        createdAt: {
          [Op.between]: [startOfDay, endOfDay],
        },
      },
      group: ["super_distributor_id"],
      raw: true,
    });

    // Step 2: Get all Super Distributors
    const superDistributors = await User.findAll({
      where: { role: "superdistributor" },
      attributes: ["id", "name", "address", "mobile"],
      raw: true,
    });

    // Step 3: Merge today's activation count
    const reportData = superDistributors.map((superDist) => {
      const match = activationCounts.find(
        (a) => a.super_distributor_id === superDist.id
      );
      return {
        super_distributor_id: superDist.id,
        supername: superDist.name,
        address: superDist.address,
        mobile: superDist.mobile,
        todaysActivation: match ? match.todaysActivation : 0,
        action: "View",
      };
    });

    // Step 4: Sort descending by activation
    reportData.sort((a, b) => b.todaysActivation - a.todaysActivation);

    // Step 5: Send response
    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching Activation Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
