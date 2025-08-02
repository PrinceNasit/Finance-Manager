import express from "express";
import { isAuthenticated } from "../Middleware/auth";
import { addBudget, deleteBudget, updateBudget, getBudget } from "../Controllers/budgetController";

const router = express.Router()

router.post("/add",isAuthenticated,addBudget)
router.get("/get",isAuthenticated,getBudget)
router.delete("/delete",isAuthenticated,deleteBudget)
router.put("/update",isAuthenticated,updateBudget)

export default router;