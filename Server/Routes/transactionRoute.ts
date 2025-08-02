import express from "express";
import { isAuthenticated } from "../Middleware/auth";
import { addTransaction, deleteTransaction, editTransaction, filterTransactions, getTransactions } from "../Controllers/transactionController";

const router = express.Router();

router.post("/add", isAuthenticated, addTransaction);
router.get("/get", isAuthenticated, getTransactions);
router.get("/filter", isAuthenticated, filterTransactions);
router.delete("/delete", isAuthenticated, deleteTransaction);
router.put("/edit",isAuthenticated,editTransaction)

export default router;
