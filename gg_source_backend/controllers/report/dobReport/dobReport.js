import db from "../../../models/index.js";
const { User } = db;

/**
 * 🔹 Get Super Distributor DOB report
 */
export const getDobReport = async (req, res) => {
  try {
    const superDistributors = await User.findAll({
      where: { role: "superdistributor" },
      attributes: ["id", "name", "company_name", "mobile", "dob"],
      raw: true,
    });

    // Calculate age
    const reportData = superDistributors.map((u) => {
      const dob = new Date(u.dob);
      const ageDifMs = Date.now() - dob.getTime();
      const ageDate = new Date(ageDifMs);
      const age = Math.abs(ageDate.getUTCFullYear() - 1970);

      return {
        id: u.id,
        name: u.name,
        company: u.company_name,
        mobile: u.mobile,
        dob: u.dob,
        age,
        action: "View",
      };
    });

    res.status(200).json(reportData);
  } catch (error) {
    console.error("Error fetching DOB report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
