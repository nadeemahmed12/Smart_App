import { Op } from "sequelize";
import db from "../../../models/index.js";
const { Sales, User } = db;

// 🧩 API 4: Get Dealer Sales for a Distributor
export const getDealerSales = async (req, res) => {
  try {
    const { distributorId } = req.params;

    const salesData = await Sales.findAll({
      where: {
        distributor_id: distributorId,
        dealer_id: { [Op.ne]: null }, // distributor → dealer
      },
      include: [
        {
          model: User,
          as: "Dealer",
          attributes: ["id", "name", "company_name"],
        },
      ],
    });

    const grouped = {};

    salesData.forEach((record) => {
      const did = record.dealer_id;
      if (!grouped[did]) {
        grouped[did] = {
          dealer_id: did,
          dealer_name: record.Dealer?.name || "N/A",
          company_name: record.Dealer?.company_name || "",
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
    console.error("Error fetching Dealer sales:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
