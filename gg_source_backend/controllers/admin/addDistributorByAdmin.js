import bcrypt from "bcrypt";
import db from "../../models/index.js";

export const addDistributor = async (req, res) => {
  try {
    const {
  name,
  mobile,
  email,
  password,
  parent_id,
  company_name,
  dob,
  country,
  state,
  city,
  address
} = req.body;
 // ✅ added company_name & dob

    // ✅ Input validation
    if (!name || !mobile || !email || !password || !parent_id) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Parent validation → SuperDistributor exist karta hai ya nahi
    const parent = await db.User.findOne({
      where: { id: parent_id, role: "superdistributor" },
    });
    if (!parent) {
      return res.status(400).json({ message: "Invalid SuperDistributor (parent_id)" });
    }

    // ✅ Check if mobile/email already exist
    const existingUser = await db.User.findOne({
      where: db.sequelize.or({ mobile }, { email }),
    });
    if (existingUser) {
      return res.status(400).json({
        message:
          existingUser.mobile === mobile
            ? "Mobile already exists"
            : "Email already exists",
      });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newDistributor = await db.User.create({
  name,
  mobile,
  email,
  password: hashedPassword,
  role: "distributor",
  parent_id,
  company_name: company_name || null,
  dob: dob || null,
  country: country || null,
  state: state || null,
  city: city || null,
  address: address || null,
  is_active: true,
});

    // ✅ Distributor Info record (optional)
    await db.DistributorInfo.create({
      user_id: newDistributor.id,
      superdistributor_id: parent_id,
      company_name: company_name || `${name}'s Distribution`, // ✅ improved
    });

    res.status(201).json({
      message: "Distributor created successfully",
      data: {
        id: newDistributor.id,
        name: newDistributor.name,
        mobile: newDistributor.mobile,
        company_name: newDistributor.company_name,
        dob: newDistributor.dob,
        role: newDistributor.role,
      },
    });
  } catch (error) {
    console.error("Error creating distributor:", error);
    res.status(500).json({ message: "Server error" });
  }
};
