import bcrypt from "bcrypt";
import db from "../../models/index.js";

export const addDealer = async (req, res) => {
  try {
    const {
      name,
      mobile,
      email,
      password,
      parent_id,
      company_name,
      gst,
      dob,
      country,
      state,
      city,
      address, } = req.body;

    // ✅ Validate required fields
    if (!name || !mobile || !email || !password || !parent_id) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ Check if parent distributor exists
    const parentDistributor = await db.User.findOne({
      where: { id: parent_id, role: "distributor", is_active: true },
    });
    if (!parentDistributor) {
      return res
        .status(400)
        .json({ message: "Invalid Distributor (parent_id)" });
    }

    // ✅ Check if mobile already exists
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

    // ✅ Create dealer
    const newDealer = await db.User.create({
      name,
      mobile,
      email,
      password: hashedPassword,
      role: "dealer",
      parent_id, // link to distributor
      company_name: company_name || null,
      dob: dob || null,
      country: country || null,
      state: state || null,
      city: city || null,
      address: address || null,
      is_active: true,
    });

    // ✅ Dealer info (optional table)
    await db.DealerInfo.create({
      user_id: newDealer.id,
      distributor_id: parent_id,
      shop_name: `${name}'s Shop`,
      gst_number: gst || null,
    });

    res.status(201).json({
      message: "Dealer created successfully",
      data: {
        id: newDealer.id,
        name: newDealer.name,
        mobile: newDealer.mobile,
        role: newDealer.role,
      },
    });
  } catch (error) {
    console.error("Error creating dealer:", error);
    res.status(500).json({ message: "Server error" });
  }
};
