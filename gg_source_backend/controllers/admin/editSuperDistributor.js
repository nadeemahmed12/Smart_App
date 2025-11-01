import db from "../../models/index.js";
import bcrypt from "bcrypt";

const { User, SuperDistributorInfo, KeysInventory, KeyRemovalLogs } = db;

export const updateSuperDistributor = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      email,
      mobile,
      company_name,
      gst,
      dob,
      country,
      state,
      city,
      address,
      status,
      password,
      keysNumber,
      enterRemarksForKeys,
      userStatusFilter,
      isDeRegistered,
      keyType, // Smart / UltraSmart
      loginAs, // Yes / No
    } = req.body;

    // ✅ Step 1: Validate user
    const user = await User.findOne({
      where: { id, role: "superdistributor" },
    });
    if (!user)
      return res.status(404).json({ message: "Super Distributor not found" });

    // ✅ Step 2: Hash password if provided
    let updatedPassword = user.password;
    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      updatedPassword = await bcrypt.hash(password, salt);
    }

    // ✅ Step 3: Update user basic info
    await user.update({
      name,
      email,
      mobile,
      company_name,
      gst,
      dob,
      country,
      state,
      city,
      address,
      is_active: status === "Active",
      password: updatedPassword,
    });

    // ✅ Step 4: Ensure SuperDistributorInfo exists
    let superInfo = await SuperDistributorInfo.findOne({
      where: { user_id: id },
    });
    if (!superInfo) {
      superInfo = await SuperDistributorInfo.create({
        user_id: id,
        total_keys: 0,
      });
    }

    // ✅ Step 5: Key Logic
    let updatedKeys = superInfo.total_keys || 0;
    const numKeys = parseInt(keysNumber) || 0;

    if (numKeys > 0) {
      if (userStatusFilter === "Add") {
        // ------------------ ADD KEYS ------------------
        updatedKeys += numKeys;

        const newKeys = Array.from({ length: numKeys }).map(() => ({
          user_id: id, // ✅ required for not-null field
          status: "available",
          key_type: keyType || "smart",
          availableKeys: 1, // optional field default
        }));
        await KeysInventory.bulkCreate(newKeys);
      } else if (userStatusFilter === "Less" || isDeRegistered) {
        // ------------------ REMOVE KEYS ------------------
        updatedKeys = Math.max(0, updatedKeys - numKeys);

        // Delete from inventory (available keys only)
        await KeysInventory.destroy({
          where: {
            super_distributor_id: id,
            key_type: keyType || "smart",
            status: "available",
          },
          limit: numKeys,
        });

        // Log this removal
        await KeyRemovalLogs.create({
          dealer_id: null, // since it's from superdistributor
          quantityRemoved: numKeys,
          remarks: enterRemarksForKeys || "Keys removed by admin",
          key_type: keyType || "smart",
        });
      }
    }

    // ✅ Step 6: Update remarks & login flag
    await superInfo.update({
      total_keys: updatedKeys,
      remarks: enterRemarksForKeys || superInfo.remarks,
      login_as: loginAs === "Yes",
    });

    // ✅ Step 7: Send response
    return res.status(200).json({
      message: "Super Distributor updated successfully!",
      data: {
        user,
        superInfo,
      },
    });
  } catch (error) {
    console.error("Error updating SuperDistributor:", error);
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
