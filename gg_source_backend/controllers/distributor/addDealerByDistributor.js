import db from "../../models/index.js";
import bcrypt from "bcrypt";
import { Op } from "sequelize"; // ✅ use Op.or safely

const { User, DealerInfo } = db;

export const addDealerByDistributor = async (req, res) => {
  try {
    const distributorId = req.user.id; // ✅ from JWT

    const {
      name,
      email,
      mobile,
      password,
      company_name,
      gst,
      dob,
      country,
      state,
      city,
      address,
    } = req.body;

    // ✅ Basic validations (no confirmPassword on backend)
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: "All required fields are missing" });
    }

    // ✅ Unique email/mobile
    const existingUser = await User.findOne({
      where: { [Op.or]: [{ email }, { mobile }] },
    });
    if (existingUser) {
      return res.status(400).json({
        message: existingUser.email === email ? "Email already exists" : "Mobile already exists",
      });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create dealer (GST/DOB on users table)
    const dealer = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      role: "dealer",
      parent_id: distributorId,
      company_name: company_name || null,
      gst: gst || null,
      dob: dob || null,
      country: country || null,
      state: state || null,
      city: city || null,
      address: address || null,
      is_active: true,
    });

    // ✅ DealerInfo (lightweight)
    await DealerInfo.create({
      user_id: dealer.id,
      distributor_id: distributorId,
      shop_name: company_name || `${name}'s Shop`,
    });

    return res.status(201).json({
      message: "Dealer added successfully by distributor!",
      dealer: {
        id: dealer.id,
        name: dealer.name,
        email: dealer.email,
        mobile: dealer.mobile,
        company_name: dealer.company_name,
        gst_number: gst || null,
        role: dealer.role,
      },
    });
  } catch (error) {
    console.error("❌ Error adding dealer by distributor:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};
