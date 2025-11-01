import db from "../../models/index.js";
import bcrypt from "bcrypt";

const { User, DealerInfo } = db;

export const addDealerByDistributor = async (req, res) => {
  try {
    const distributorId = req.user.id; // from token
    const {
      name,
      email,
      mobile,
      password,
      confirmPassword,
    } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔹 Create dealer in User table
    const dealer = await User.create({
      name,
      email,
      mobile,
      role: "dealer",
      parent_id: distributorId,
      password: hashedPassword,
      confirmpassword: hashedPassword,
    });

    // 🔹 Create dealer info
    await DealerInfo.create({
      user_id: dealer.id,
      distributor_id: distributorId,
      
    });

    res.status(201).json({ message: "Dealer added successfully", dealer });
  } catch (error) {
    console.error("Error adding dealer:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
