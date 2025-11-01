

//EXTRA CODE


import db from "../../../models/index.js";
const { Sales, User } = db;

// 🧩 Admin Key Record Report
export const getKeyRecordReport = async (req, res) => {
  try {
    // 🔹 Step 1: Find Admin
    const admin = await User.findOne({
      where: { parent_id: null },
      attributes: ["id", "name"],
    });

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    // 🔹 Step 2: Fetch all key records related to admin
    // Since admin gives keys to super distributors, we get all transactions
    // where admin is the source (top-level, so no parent IDs)
    const keyRecords = await Sales.findAll({
      where: {
        super_distributor_id: null,
        distributor_id: null,
        dealer_id: null,
      },
      attributes: [
        "id",
        ["quantity", "keys"],
        ["transaction_type", "transactionType"],
        ["key_type", "keyType"],
        ["date", "assignedDate"],
      ],
      order: [["date", "DESC"]],
      raw: true,
    });

    // 🔹 Step 3: Format response for frontend
    const formattedData = keyRecords.map((record, index) => ({
      sr: index + 1,
      keys: record.keys,
      transactionType:
        record.transactionType.charAt(0).toUpperCase() +
        record.transactionType.slice(1),
      keyType:
        record.keyType.charAt(0).toUpperCase() + record.keyType.slice(1),
      assignedDate: record.assignedDate,
    }));

    res.status(200).json(formattedData);
  } catch (error) {
    console.error("❌ Error fetching key record report:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
