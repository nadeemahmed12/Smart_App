import db from "../../models/index.js";

export const getAllDealer = async (req, res) => {
  try {
    const dealers = await db.User.findAll({
      where: { role: "dealer" },
      attributes: [
        "id",
        "name",
        "mobile",
        "email",
        "company_name",
        "dob",
        "is_active",
        "parent_id",
      ],
      include: [
        {
          model: db.User,
          as: "parent", // Distributor (parent)
          attributes: ["id", "name"],
        },
      ],
      order: [["id", "ASC"]],
    });

    if (!dealers.length) {
      return res.status(404).json({ message: "No dealers found" });
    }

    res.status(200).json({
      message: "Dealers fetched successfully",
      data: dealers,
    });
  } catch (error) {
    console.error("❌ Error fetching dealers:", error);
    res.status(500).json({ message: "Server error" });
  }
};
