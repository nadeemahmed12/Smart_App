import { Op } from "sequelize";
import db from "../../../models/index.js";
const { Sales, User } = db;

// 🧩 API 3: Get Distributor Sales for a Super Distributor
export const getDistributorSales = async (req, res) => {
  try {
    const { superDistributorId } = req.params;

    const salesData = await Sales.findAll({
      where: {
        super_distributor_id: superDistributorId,
        distributor_id: { [Op.ne]: null },
        dealer_id: null, // means super distributor → distributor level
      },
      include: [
        {
          model: User,
          as: "Distributor",
          attributes: ["id", "name", "company_name"],
        },
      ],
    });

    const grouped = {};

    salesData.forEach((record) => {
      const did = record.distributor_id;
      if (!grouped[did]) {
        grouped[did] = {
          distributor_id: did,
          distributor_name: record.Distributor?.name || "N/A",
          company_name: record.Distributor?.company_name || "",
          smart_keys: 0,
          ultra_keys: 0,
          transaction_type: record.transaction_type,
          date: record.date,
          remarks: record.remarks,
          action: "View",
        };
      }

      if (record.key_type === "smart") grouped[did].smart_keys += record.quantity;
      else if (record.key_type === "ultra") grouped[did].ultra_keys += record.quantity;
    });

    res.status(200).json(Object.values(grouped));
  } catch (error) {
    console.error("Error fetching Distributor sales:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
