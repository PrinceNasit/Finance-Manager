import express from 'express';
import { isAuthenticated } from '../Middleware/auth';
import { addAccount, getAccounts } from '../Controllers/accountController';

const router = express.Router();

router.post("/add",isAuthenticated,addAccount);
router.get("/get",isAuthenticated,getAccounts);

export default router;