import express from "express";
import { getAdminSalesSummary } from "../controllers/report/sales/getAdminSalesController.js";
import { getSuperDistributorSales } from "../controllers/report/sales/getsuperdistributersales.js";
import { getDistributorSales } from "../controllers/report/sales/getDistributerController.js";
import { getDealerSales } from "../controllers/report/sales/getDealerSalesController.js";
import { getAdminStockReport } from "../controllers/report/stock/stockReportController.js";
import { getDistributorStock } from "../controllers/report/stock/distributorStock.js";
import { getDealerStock } from "../controllers/report/stock/dealerStock.js";
import { getLowActivationReport } from "../controllers/report/lowActivationReport/lowActivationReport.js";
import { getDistributorLowActivationReport } from "../controllers/report/lowActivationReport/distributorLowActivationReport.js";
import { getDealerLowActivationReport } from "../controllers/report/lowActivationReport/dealerLowActivationReport.js";
import { getActivationReport } from "../controllers/report/activationReport/activationReport.js";
import { getDistributorActivationReport } from "../controllers/report/activationReport/distributorActivationReport.js";
import { getDealerActivationReport } from "../controllers/report/activationReport/dealerActivationReport.js";
import { getDobReport } from "../controllers/report/dobReport/dobReport.js";
import { getDistributorDobReport } from "../controllers/report/dobReport/distributorDobReport.js";
import { getKeyRecordReport } from "../controllers/report/keyRecord/keyRecordReport.js";
const router = express.Router();

//sales
router.get("/sellreport", getAdminSalesSummary);
router.get("/sell/superdistributor", getSuperDistributorSales);
router.get("/sell/distributor/:superDistributorId", getDistributorSales); // ✅ API 3
router.get("/sell/dealer/:distributorId", getDealerSales); 



//stock
router.get("/stock/superdistributor",getAdminStockReport);
router.get("/stock/distributor/:superDistributorId",getDistributorStock)
router.get("/stock/dealer/:distributorId",getDealerStock)

//lowActivationReport
router.get("/lowactivationreport/superdistributor",getLowActivationReport);
router.get("/lowactivation/distributor/:superDistributorId",getDistributorLowActivationReport)
router.get("/lowactivation/dealer/:distributorId",getDealerLowActivationReport)

//activation
router.get("/activationreport",getActivationReport)
router.get("/activation/distributor/:superDistributorId",getDistributorActivationReport);
router.get("/activation/dealer/:distributorId",getDealerActivationReport);

//dobReport
router.get("/dobreport",getDobReport);
router.get("/dobreport/distributor/:superDistributorId", getDistributorDobReport);
router.get("/dobreport/dealer/:distributorId",getDealerActivationReport)

//keyrecord
router.get("/keyrecord",getKeyRecordReport)











export default router;