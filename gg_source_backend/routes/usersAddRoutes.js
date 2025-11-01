import express from "express"
import {addUser} from "../controllers/admin/userController.js"
import { authMiddleware } from "../middlware/authMiddleware.js"
import { getSuperDistributors } from "../controllers/admin/getSuperDistributorController.js"
import { addDistributor } from "../controllers/admin/addDistributorByAdmin.js"

import { getAllDistributors } from "../controllers/admin/getDistributorList.js"
import { addDealer } from "../controllers/admin/addDealerByAdmin.js"
import { updateSuperDistributor } from "../controllers/admin/editSuperDistributor.js"
import { updateDistributor } from "../controllers/admin/editDistributor.js" 
import { updateDealer } from "../controllers/admin/editDealer.js"
import { adminDashboard } from "../controllers/admin/adminDashboard.js"
import { Router } from "express"
import { getAllDealer } from "../controllers/admin/getDealerController.js"
import { impersonateSuperDistributor } from "../controllers/admin/impersonateSuperController.js";
import { getSuperDistributorById } from "../controllers/admin/getSuperDistributorById.js"
import { getDistributorById } from "../controllers/admin/getDistributorById.js"
import { impersonateDistributor } from "../controllers/admin/impersonateDistributor.js"

const router=Router()
router.get("/dashboard",authMiddleware,adminDashboard)
router.post("/superdistributor/add", authMiddleware, addUser);
router.get("/superdistributors/list",authMiddleware,getSuperDistributors)
router.post("/distributor/add",authMiddleware, addDistributor)

router.get("/distributor/list",authMiddleware, getAllDistributors);
router.post("/dealer/add",authMiddleware, addDealer);
router.get("/dealer/list",authMiddleware, getAllDealer);
router.post("/impersonate/superdistributor/:superDistributorId", authMiddleware, impersonateSuperDistributor);
router.post("/impersonate/distributor/:id",authMiddleware,impersonateDistributor);

router.get("/superdistributor/:id", authMiddleware, getSuperDistributorById);
router.get("/distributor/:id",authMiddleware,getDistributorById);

router.put("/updatesuperdistributor/:id",authMiddleware, updateSuperDistributor);
router.put("/updatedistributor/:id",authMiddleware,updateDistributor);
router.put("/updatedealer/:id",authMiddleware,updateDealer)




export default router;