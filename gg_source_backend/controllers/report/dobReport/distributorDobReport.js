import db from "../../../models/index.js";
const { User } = db;

/**
 * 🔹 Get DOB details of all Distributors under a specific Super Distributor
 */
export const getDistributorDobReport = async (req, res) => {
  try {
    const { superDistributorId } = req.params;

    if (!superDistributorId) {
      return res.status(400).json({ error: "Super Distributor ID is required" });
    }

    // 🔹 Fetch all distributors whose parent is this Super Distributor
    const distributors = await User.findAll({
      where: {
        parent_id: superDistributorId,
        role: "distributor",
      },
      attributes: ["id", "name", "company_name", "mobile", "dob"],
      raw: true,
    });

    // 🔹 Calculate Age and format response
    const reportData = distributors.map((user) => {
      let age = "N/A";
      if (user.dob) {
        const dob = new Date(user.dob);
        const ageDifMs = Date.now() - dob.getTime();
        const ageDate = new Date(ageDifMs);
        age = Math.abs(ageDate.getUTCFullYear() - 1970);
      }

      return {
        id: user.id,
        name: user.name,
        company: user.company_name,
        mobile: user.mobile,
        dob: user.dob,
        age,
      };
    });

    res.status(200).json(reportData);
  } catch (error) {
    console.error("❌ Error fetching Distributor DOB Report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
