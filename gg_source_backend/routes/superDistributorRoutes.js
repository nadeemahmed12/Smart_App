import { Router } from "express";
import { authMiddleware } from "../middlware/authMiddleware.js";
import { loginSuperDistributor } from "../controllers/superDistributor/loginSuperDistributor.js";
import { addDistributorBySuper } from "../controllers/superDistributor/addDistributorBySuper.js";
import {listDistributorBySuper} from "../controllers/superDistributor/listDistributor.js"
import { addDealerBySuper } from "../controllers/superDistributor/addDealerBySuper.js";
import { listDealersBySuper } from "../controllers/superDistributor/listDealerUnderSuper.js";
import { superDistributorDashboard } from "../controllers/superDistributor/superDistributorDashboard.js";

const router=Router()

// POST /api/auth/login
router.post("/auth/login",loginSuperDistributor);
router.post("/distributor/add",authMiddleware,addDistributorBySuper);
router.get("/distributor/list",authMiddleware,listDistributorBySuper);
router.post("/dealer/add",authMiddleware,addDealerBySuper);
router.get("/dealer/list",authMiddleware,listDealersBySuper);
router.get("/dashboard",authMiddleware,superDistributorDashboard)




export default router;