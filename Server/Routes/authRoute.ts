import express from 'express'
import { getUser, getUserById, getUsers, Login, register, sendLinkAgain, verifyUser } from '../Controllers/authController';
import { isAuthenticated } from '../Middleware/auth';
const router = express.Router()

router.post("/register",register)
router.post("/login",Login)
router.get("/verify",verifyUser)
router.post("/sendLink",sendLinkAgain)
router.get("/user",isAuthenticated,getUser)
router.get("/users",isAuthenticated,getUsers)
router.get("/getUser",getUserById)

export default router;