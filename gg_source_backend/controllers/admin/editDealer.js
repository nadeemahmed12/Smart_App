import bcrypt from "bcrypt";
import db from "../../models/index.js";

const { User, DealerInfo } = db;

// ✅ Update Dealer (Admin side)
export const updateDealer = async (req, res) => {
  try {
    const { id } = req.params; // Dealer ka user_id
    const {
      name,
      email,
      mobile,
      company,
      gst,
      dealerCode,
      showNumber,
      dob,
      country,
      state,
      city,
      address,
      status,
      password,
      confirmPassword,
      deRegister,
    } = req.body;

    // 🧩 Step 1: Find dealer user
    const dealer = await User.findOne({ where: { id } });
    if (!dealer) {
      return res.status(404).json({ message: "Dealer not found" });
    }

    // 🧩 Step 2: Find dealer info
    const dealerInfo = await DealerInfo.findOne({ where: { user_id: id } });

    // 🧩 Step 3: Update User table
    await dealer.update({
      name: name || dealer.name,
      email: email || dealer.email,
      mobile: mobile || dealer.mobile,
      company: company || dealer.company,
      gst: gst || dealer.gst,
      dealer_code: dealerCode || dealer.dealer_code,
      show_number: showNumber || dealer.show_number,
      dob: dob || dealer.dob,
      country: country || dealer.country,
      state: state || dealer.state,
      city: city || dealer.city,
      address: address || dealer.address,
      status: status || dealer.status,
      de_register: deRegister ?? dealer.de_register,
    });

    // 🧩 Step 4: Update password if needed
    if (password && password === confirmPassword) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(password, salt);
      await dealer.update({ password: hashed });
    }

    // 🧩 Step 5: Update DealerInfo table
    if (dealerInfo) {
      await dealerInfo.update({
        name,
      email,
      mobile,
      company,
      gst,
      dealerCode,
      showNumber,
      dob,
      country,
      state,
      city,
      address,
      status,
      password,
      });
    }

    res.status(200).json({
      message: "✅ Dealer updated successfully",
      dealer,
      dealerInfo,
    });
  } catch (error) {
    console.error("❌ Error updating dealer:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
