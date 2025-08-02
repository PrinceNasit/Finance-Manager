import express from "express";
import { isAuthenticated } from "../Middleware/auth";
import { addCollaboration, addMembers, addUserThreshold, getApprovalRequests, getAvailableUsers, getCollaboration, getCollaborationById, getFamilyGroupMembers, getUserThresholds, responseInvite, responseRequests } from "../Controllers/collaborationController";

const router = express.Router()

router.post("/add",isAuthenticated,addCollaboration)
router.get("/get",isAuthenticated,getCollaboration)
router.get("/availableUsers",isAuthenticated,getAvailableUsers)
router.post("/sendInvite",isAuthenticated,addMembers)
router.get("/getFamily",isAuthenticated,getCollaborationById)
router.put("/responseInvite",responseInvite)
router.get("/getGroupMembers",isAuthenticated,getFamilyGroupMembers)
router.post("/addThreshold",isAuthenticated,addUserThreshold)
router.get("/getThresholds",isAuthenticated,getUserThresholds)
router.get("/getApprovalReq",isAuthenticated,getApprovalRequests)
router.put("/responseRequest",isAuthenticated,responseRequests)

export default router;