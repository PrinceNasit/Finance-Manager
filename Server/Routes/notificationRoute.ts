import express from "express";
import { isAuthenticated } from "../Middleware/auth";
import { getNotifications, readNotification } from "../Controllers/notificationController";

const router = express.Router()

router.get("/get",isAuthenticated,getNotifications)
router.put("/read",isAuthenticated,readNotification)

export default router;