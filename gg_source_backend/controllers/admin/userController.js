import bcrypt from "bcrypt";
import db from "../../models/index.js";

const { User, SuperDistributorInfo } = db;

export const addUser = async (req, res) => {
  try {
    const { 
      name,
      mobile,
      password,
      role,
      dob,
      parent_id,
      email,
      company_name,
      country,
      state,
      city,
      address,
      gst,                // ✅ Add this
      remarks             // ✅ Add this
    } = req.body;

    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    if (!name || !mobile || !password || !role)
      return res.status(400).json({ message: "Name, mobile, password, role required" });

    const existing = await User.findOne({ where: { mobile } });
    if (existing) return res.status(400).json({ message: "Mobile already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Step 1: Create User
    const user = await User.create({
      name,
      mobile,
      password: hashedPassword,
      role,
      dob,
      parent_id: parent_id || null,
      email: email || null,
      company_name: company_name || null,
      country: country || null,
      state: state || null,
      city: city || null,
      address: address || null,
    });

    // ✅ Step 2: Create SuperDistributorInfo record only if role == "superdistributor"
    if (role === "superdistributor") {
      await SuperDistributorInfo.create({
        user_id: user.id,
        gst_number: gst || null,
        remarks: remarks || "",
        total_keys: 0,
      });
    }

    res.status(201).json({ message: "User added successfully", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
