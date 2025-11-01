import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col } from "sequelize";

/**
 * 🔹 Get all Dealers under a Distributor
 * with their total activated keys (low activation count)
 */
export const getDealerLowActivationReport = async (req, res) => {
  try {
    const { distributorId } = req.params;
    const { fromDate, toDate } = req.query;

    if (!distributorId) {
      return res.status(400).json({ error: "Distributor ID is required" });
    }

    // Step 1: Date filter (optional)
    const whereCondition = {};
    if (fromDate && toDate) {
      whereCondition.createdAt = {
        [Op.between]: [new Date(fromDate), new Date(toDate)],
      };
    }

    // Step 2: Activation count per dealer
    const activations = await ActivationLogs.findAll({
      attributes: [
        "dealer_id",
        [fn("COUNT", col("id")), "activatedKeys"],
      ],
      where: {
        distributor_id: distributorId,
        ...whereCondition,
      },
      group: ["dealer_id"],
      raw: true,
    });

    // Step 3: Get all dealers under this distributor
    const dealers = await User.findAll({
      where: { parent_id: distributorId, role: "dealer" },
      attributes: ["id", "name", "company_name", "mobile", "address"],
      raw: true,
    });

    // Step 4: Merge activation count
    const reportData = dealers.map((dealer) => {
      const match = activations.find((a) => a.dealer_id === dealer.id);
      return {
        dealer_id: dealer.id,
        name: dealer.name,
        company: dealer.company_name,
        mobile: dealer.mobile,
        address: dealer.address,
        activatedKeys: match ? match.activatedKeys : 0,
      };
    });

    // Step 5: Sort ascending
    reportData.sort((a, b) => a.activatedKeys - b.activatedKeys);

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching Dealer Low Activation Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
