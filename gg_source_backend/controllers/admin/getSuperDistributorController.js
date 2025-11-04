import db from "../../models/index.js";
const { User, KeysInventory, SuperDistributorInfo } = db;

export const getSuperDistributors = async (req, res) => {
  try {
    const superDistributors = await User.findAll({
      where: { role: "superdistributor" },
      attributes: [
        "id",
        "name",
        "mobile",
        "email",
        "company_name",
        "dob",
        "is_active",
      ],
      order: [["name", "ASC"]],
      include: [
        {
          model: KeysInventory,
          as: "KeysInventories",
          attributes: ["key_type", "available_keys"],
        },
        {
          model: SuperDistributorInfo,
          as: "SuperDistributorInfo",
          attributes: ["gst_number", "remarks"], // ✅ added here
        },
      ],
    });

    if (!superDistributors.length) {
      return res.status(404).json({ message: "No SuperDistributors found" });
    }

    // ✅ Corrected Key Count Logic
    const formatted = superDistributors.map((sd) => {
      let smartKey = 0;
      let ultraSmartKey = 0;

      sd.KeysInventories?.forEach((key) => {
        if (key.key_type === "smart") smartKey += key.availableKeys;
        if (key.key_type === "ultrasmart") ultraSmartKey += key.availableKeys;
      });

      return {
        id: sd.id,
        name: sd.name,
        mobile: sd.mobile,
        email: sd.email,
        company_name: sd.company_name,
        dob: sd.dob,
        is_active: sd.is_active,
        smartKeys: smartKey,
        ultraSmartKeys: ultraSmartKey,
        gst_number: sd.SuperDistributorInfo?.gst_number || null, // ✅ added
        remarks: sd.SuperDistributorInfo?.remarks || "",          // ✅ added
      };
    });

    res.status(200).json({
      message: "SuperDistributors fetched successfully",
      data: formatted,
    });
  } catch (error) {
    console.error("Error fetching superdistributors:", error);
    res.status(500).json({ message: "Server error" });
  }
};
