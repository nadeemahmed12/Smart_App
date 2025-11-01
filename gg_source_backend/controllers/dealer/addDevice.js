import db from "../../models/index.js";

const { Device, User } = db;

export const addDevice = async (req, res) => {
  try {
    const dealerId = req.user.id; // Dealer ID from JWT
    const { name, mobile, email, imei, imei2, keyType } = req.body;

    if (!name || !mobile || !email || !imei) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    // Check if IMEI already exists
    const existingDevice = await Device.findOne({ where: { imei } });
    if (existingDevice) {
      return res.status(400).json({ message: "Device with this IMEI already exists" });
    }

    const device = await Device.create({
      dealer_id: dealerId,
      name,
      mobile,
      email,
      imei,
      imei2: imei2 || null,
      keyType,
      status: "inactive",
    });

    res.status(201).json({ message: "Device added successfully", device });
  } catch (error) {
    console.error("Error adding device:", error);
    res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
