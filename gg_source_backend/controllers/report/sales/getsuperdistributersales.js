import { Op } from "sequelize";
import db from "../../../models/index.js";
const { Sales, User } = db;


// 🧩 API 2: Get Super Distributor Sales
export const getSuperDistributorSales = async (req, res) => {
  try {
    const salesData = await Sales.findAll({
      where: {
        super_distributor_id: { [Op.ne]: null },
        distributor_id: null, // ensure admin -> super distributor level
      },
      include: [
        {
          model: User,
          as: "SuperDistributor",
          attributes: ["id", "name", "company_name"],
        },
      ],
    });

    const grouped = {};

    salesData.forEach((record) => {
      const sid = record.super_distributor_id;
      if (!grouped[sid]) {
        grouped[sid] = {
          super_distributor_id: sid,
          super_distributor_name: record.SuperDistributor?.name || "N/A",
          company_name: record.SuperDistributor?.company_name || "",
          smart_keys: 0,
          ultra_keys: 0,
          transaction_type: record.transaction_type,
          date: record.date,
          remarks: record.remarks,
          action: "View",
        };
      }

      if (record.key_type === "smart") grouped[sid].smart_keys += record.quantity;
      else if (record.key_type === "ultra") grouped[sid].ultra_keys += record.quantity;
    });

    res.status(200).json(Object.values(grouped));
  } catch (error) {
    console.error("Error fetching Super Distributor sales:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
