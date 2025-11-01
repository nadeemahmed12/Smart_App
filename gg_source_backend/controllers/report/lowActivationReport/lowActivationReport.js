import db from "../../../models/index.js";
const { User, ActivationLogs } = db;
import { Op, fn, col, literal } from "sequelize";

/**
 * 🔹 Low Activation Report
 * This API returns all super distributors + their total activated keys count.
 * You can later apply filters (like date range or sorting) from frontend.
 */
export const getLowActivationReport = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    // Step 1: Filter ActivationLogs by date range if provided
    const whereCondition = {};
    if (fromDate && toDate) {
      whereCondition.createdAt = {
        [Op.between]: [new Date(fromDate), new Date(toDate)],
      };
    }

    // Step 2: Get count of activated keys per super distributor
    const activations = await ActivationLogs.findAll({
      attributes: [
        "super_distributor_id",
        [fn("COUNT", col("id")), "activatedKeys"],
      ],
      where: whereCondition,
      group: ["super_distributor_id"],
      raw: true,
    });

    // Step 3: Fetch all Super Distributors from User table (role = 'super_distributor')
    const superDistributors = await User.findAll({
      where: { role: "superdistributor" },
      attributes: [
        "id",
        "name",
        "company_name",
        "mobile",
        "address",
      ],
      raw: true,
    });

    // Step 4: Merge Activation Counts into Super Distributor list
    const reportData = superDistributors.map((sd) => {
      const match = activations.find(
        (a) => a.super_distributor_id === sd.id
      );
      return {
        super_distributor_id: sd.id,
        name: sd.name,
        company: sd.company_name,
        mobile: sd.mobile,
        address: sd.address,
        activatedKeys: match ? match.activatedKeys : 0,
        action: "View",
      };
    });

    // Step 5: Sort (optional: by lowest activation)
    reportData.sort((a, b) => a.activatedKeys - b.activatedKeys);

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching low activation report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
