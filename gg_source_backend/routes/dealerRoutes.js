import { Router } from "express";
import { loginDealer } from "../controllers/dealer/loginDealer.js";
import { authMiddleware } from "../middlware/authMiddleware.js";
import { addDevice } from "../controllers/dealer/addDevice.js";
import { deviceList } from "../controllers/dealer/devicelist.js";
import { dealerDashboard } from "../controllers/dealer/dealerDashboard.js";
import { generateQR } from "../controllers/dealer/generateQR.js";




const router=Router()

router.post("/auth/login",loginDealer)
router.post("/add/device",authMiddleware,addDevice)
router.get("/device/list",authMiddleware,deviceList);
router.get("/dashboard",authMiddleware,dealerDashboard)
router.get("/generateQR", authMiddleware, generateQR);


export default router;