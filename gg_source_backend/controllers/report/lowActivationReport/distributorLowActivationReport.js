import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col } from "sequelize";

/**
 * 🔹 Get all Distributors under a Super Distributor
 * along with their total activated keys (low activation count)
 */
export const getDistributorLowActivationReport = async (req, res) => {
  try {
    const { superDistributorId } = req.params;
    const { fromDate, toDate } = req.query;

    if (!superDistributorId) {
      return res.status(400).json({ error: "Super Distributor ID is required" });
    }

    // Step 1: Date Filter (optional)
    const whereCondition = {};
    if (fromDate && toDate) {
      whereCondition.createdAt = {
        [Op.between]: [new Date(fromDate), new Date(toDate)],
      };
    }

    // Step 2: Count activated keys per distributor (under that super distributor)
    const activations = await ActivationLogs.findAll({
      attributes: [
        "distributor_id",
        [fn("COUNT", col("id")), "activatedKeys"],
      ],
      where: {
        super_distributor_id: superDistributorId,
        ...whereCondition,
      },
      group: ["distributor_id"],
      raw: true,
    });

    // Step 3: Get all distributors under this Super Distributor
    const distributors = await User.findAll({
      where: { parent_id: superDistributorId, role: "distributor" },
      attributes: [
        "id",
        "name",
        "company_name",
        "mobile",
        "address",
      ],
      raw: true,
    });

    // Step 4: Merge activation count into distributor list
    const reportData = distributors.map((dist) => {
      const match = activations.find(
        (a) => a.distributor_id === dist.id
      );
      return {
        distributor_id: dist.id,
        name: dist.name,
        company: dist.company_name,
        mobile: dist.mobile,
        address: dist.address,
        activatedKeys: match ? match.activatedKeys : 0,
        action: "View",
      };
    });

    // Step 5: Sort (optional — ascending order by activated keys)
    reportData.sort((a, b) => a.activatedKeys - b.activatedKeys);

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching Distributor Low Activation Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
