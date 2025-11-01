import db from "../../models/index.js";

const { Device } = db;

export const deviceList = async (req, res) => {
  try {
    const dealerId = req.user.id; // Dealer ID from JWT

    const devices = await Device.findAll({
      where: { dealer_id: dealerId },
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json({ devices });
  } catch (error) {
    console.error("Error fetching devices:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
