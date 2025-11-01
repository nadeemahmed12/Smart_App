import db from "../../../models/index.js";

const Sales = db.Sales;
const Users = db.User; // main users table

// ===========================
// 1️⃣ ADMIN SALES SUMMARY API
// ===========================
export const getAdminSalesSummary = async (req, res) => {
  try {
    // ✅ Step 1: Find admin user (parent_id = null)
    const admin = await Users.findOne({
      where: { parent_id: null },
    });

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    // ✅ Step 2: Calculate total Smart & Ultra sales by admin
    const adminSales = await Sales.findAll({
      where: { distributor_id: null, super_distributor_id: null }, // top-level sales
    });

    let smartKeys = 0;
    let ultraKeys = 0;

    adminSales.forEach((sale) => {
      if (sale.key_type === "smart") smartKeys += sale.quantity;
      if (sale.key_type === "ultra") ultraKeys += sale.quantity;
    });

    // ✅ Step 3: Return final JSON
    return res.status(200).json({
      admin_sales: {
        smartKeys,
        ultraKeys,
        action: "View",
      },
    });
  } catch (error) {
    console.error("Error fetching admin sales summary:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
