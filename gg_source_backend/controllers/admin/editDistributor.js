import bcrypt from "bcrypt";
import db from "../../models/index.js";

const { User, DistributorInfo, KeysInventory, KeyRemovalLogs } = db;

export const updateDistributor = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      email,
      mobile,
      password,
      company_name, // ✅ frontend se aa raha hai ye
      gst,
      dob,
      country,
      state,
      city,
      address,
      status,
      loginAs,
      isDeRegistered,
    } = req.body;

    // ✅ Step 1: Check distributor existence
    const distributor = await User.findOne({
      where: { id, role: "distributor" },
    });

    if (!distributor) {
      return res.status(404).json({ message: "Distributor not found" });
    }

    // ✅ Step 2: Hash password (if changed)
    let hashedPassword = distributor.password;
    if (password && password.trim() !== "") {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    // ✅ Step 3: Update distributor basic info
    await distributor.update({
      name,
      email,
      mobile,
      password: hashedPassword,
      company_name, // ✅ use correct key
      dob,
      country,
      state,
      city,
      address,
      is_active: status === "Active" || status === "active",
    });

    // ✅ Step 4: DistributorInfo update or create
    let info = await DistributorInfo.findOne({ where: { user_id: id } });

    if (!info) {
      info = await DistributorInfo.create({
        user_id: id,
        superdistributor_id: distributor.parent_id,
      });
    }

    await info.update({
      gst_number: gst || null,
      login_as: loginAs === "Yes",
    });

    // ✅ Step 5: Key Deduction Logic
    if (isDeRegistered) {
      const keysToRemove = await KeysInventory.findAll({
        where: { distributor_id: id },
      });

      const totalKeys = keysToRemove.length;

      if (totalKeys > 0) {
        // Delete distributor keys
        await KeysInventory.destroy({ where: { distributor_id: id } });

        // Log removed keys
        await KeyRemovalLogs.create({
          dealer_id: null,
          quantityRemoved: totalKeys,
          remarks: `Keys returned from Distributor ID ${id}`,
          key_type: "smart",
        });
      }
    }

    // ✅ Step 6: Final Response
    return res.status(200).json({
      message: "Distributor updated successfully!",
      data: {
        id,
        name,
        email,
        mobile,
        company_name,
        gst_number: gst,
        keyAction: isDeRegistered ? "Keys returned to Admin" : "No key change",
        loginAccess: loginAs === "Yes" ? "Enabled" : "Disabled",
      },
    });
  } catch (error) {
    console.error("Error updating distributor:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
