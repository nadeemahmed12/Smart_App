import { Router } from "express";
import { authMiddleware } from "../middlware/authMiddleware.js";
import { loginDistributor } from "../controllers/distributor/loginDistributor.js";
import { addDealerByDistributor } from "../controllers/distributor/addDealerByDistributor.js";
import { listDealersByDistributor } from "../controllers/distributor/dealerListByDistributor.js";
import { distributorDashboard } from "../controllers/distributor/distributorDashboard.js";
const router=Router()

router.post("/auth/login",loginDistributor)
router.post("/dealer/add",authMiddleware,addDealerByDistributor);
router.get("/dealer/list",authMiddleware,listDealersByDistributor);
router.get("/dashboard",authMiddleware,distributorDashboard)

export default router;
