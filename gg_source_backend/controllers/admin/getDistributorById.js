import db from "../../models/index.js";
const { User, DistributorInfo } = db;

export const getDistributorById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findOne({
      where: { id, role: "distributor" },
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
    model: DistributorInfo,
    as: "DistributorInfo",
    attributes: ["gst_number", "superdistributor_id"],
    include: [
      {
        model: User,
        as: "SuperDistributor",
        attributes: ["id", "name", "company_name"],
      },
    ],
  },
],
    });

    if (!user) {
      return res.status(404).json({ message: "Distributor not found" });
    }

    return res.status(200).json({
      message: "Distributor fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error fetching Distributor:", error);
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
