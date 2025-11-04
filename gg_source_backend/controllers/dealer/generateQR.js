import QRCode from "qrcode";
import db from "../../models/index.js";

const { User } = db;

export const generateQR = async (req, res) => {
 try {
    const dealerId = req.query.dealerId;
    const dealer = await User.findByPk(dealerId, {
      attributes: ["id", "name", "company_name", "mobile"],
    });

    if (!dealer) {
      return res.status(404).json({ message: "Dealer not found" });
    }

    // ✅ Redirect URL (replace domain when you deploy)
    const baseURL = "https://ggsource.in/verify";
    const qrURL = `${baseURL}?dealerId=${dealer.id}`;

    // ✅ Generate QR Code for that URL
    const qrCode = await QRCode.toDataURL(qrURL);

    return res.status(200).json({ qrCode, redirectTo: qrURL });
  } catch (error) {
    console.error("Error generating QR:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};