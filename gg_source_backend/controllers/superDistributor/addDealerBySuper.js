import bcrypt from "bcrypt";
import db from "../../models/index.js";

const { User, DealerInfo } = db;

// ✅ Add Dealer (SuperDistributor side)
export const addDealerBySuper = async (req, res) => {
  try {
    const superId = req.user.id; // JWT middleware se milega
    const {
      name,
      email,
      mobile,
      company,
      password,
      confirmPassword,
      country,
      state,
      city,
      address,
      status,
      distributorId, // mandatory: choose distributor under this super
    } = req.body;

    if (!name || !email || !password || !confirmPassword || !distributorId) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // 🔹 Check if distributor belongs to this super
    const distributor = await User.findOne({
      where: { id: distributorId, parent_id: superId, role: "distributor" },
    });

    if (!distributor) {
      return res.status(403).json({
        message: "You can only add dealers under your own distributors",
      });
    }

    // 🔹 Check if email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // 🔹 Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 🔹 Create dealer
    const dealer = await User.create({
      name,
      email,
      mobile,
      company_name: company,
      password: hashedPassword,
      role: "dealer",
      parent_id: distributorId, // dealer's parent is the distributor
      country,
      state,
      city,
      address,
      is_active: status === "Active" ? true : false,
    });

    // 🔹 Create DealerInfo
    await DealerInfo.create({
      user_id: dealer.id,
      distributor_id: distributorId,
      shop_name: company,
      area: city,
      max_devices: 0,
    });

    res.status(201).json({
      message: "Dealer added successfully under the distributor!",
      dealer,
    });
  } catch (error) {
    console.error("Error adding dealer:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
