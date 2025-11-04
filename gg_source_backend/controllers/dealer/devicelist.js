import db from "../../models/index.js";

const { Device } = db;

export const deviceList = async (req, res) => {
  try {
    const dealerId = req.user.id; // JWT se logged-in dealer ka ID

    // ✅ Fetch all devices of this dealer
    const devices = await Device.findAll({
      where: { dealer_id: dealerId },
      order: [["createdAt", "DESC"]],
    });

    // ✅ Map backend fields to frontend format
    const formattedDevices = devices.map((d) => ({
      id: d.id,
      name: d.name,
      mobile: d.mobile,
      imei1: d.imei,
      imei2: d.imei2,
      loanId: d.metadata?.loanId || "-", // optional future field
      loanProvider: d.metadata?.loanProvider || "-", // optional future field
      enrollDate: d.createdAt ? new Date(d.createdAt).toLocaleDateString() : "-",
      deregisterDate: d.metadata?.deregisterDate || "-", // optional
      lockStatus: d.status === "active" ? "UnLock" : "Lock",
      registeredStatus:
        d.status === "active" ? "Active" : d.status === "blocked" ? "De-Registered" : "Inactive",
    }));

    return res.status(200).json({
      message: "Devices fetched successfully",
      devices: formattedDevices,
    });
  } catch (error) {
    console.error("❌ Error fetching devices:", error);
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};
