import db from "../../models/index.js";
const { User, SuperDistributorInfo } = db;

export const getSuperDistributorById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findOne({
      where: { id, role: "superdistributor" },
      attributes: [
        "id",
        "name",
        "email",
        "mobile",
        "company_name",
        "dob",
        "country",
        "state",
        "city",
        "address",
        "is_active",
      ],
      include: [
        {
          model: SuperDistributorInfo,
          as: "SuperDistributorInfo",
          attributes: [
            "gst_number",
            "total_keys",
            "remarks",
          ],
        },
      ],
    });

    if (!user) {
      return res.status(404).json({ message: "Super Distributor not found" });
    }

    return res.status(200).json({
      message: "Super Distributor fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error fetching SuperDistributor:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
