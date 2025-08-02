import express from "express";
import { isAuthenticated } from "../Middleware/auth";
import { getDashboardData, getFinancialHealthScore, getNews } from "../Controllers/dashboardController";

const router = express.Router()

router.get("/get",isAuthenticated,getDashboardData)
router.get("/news",isAuthenticated,getNews)
router.get("/healthScore",isAuthenticated,getFinancialHealthScore)

export default router;