import {Router} from "express";
import {apply,myApplications,jobApplications,updateStatus,withdraw} from "../controllers/applicationController.js";
import {protect,allowRoles} from "../middleware/authMiddleware.js";
const r=Router();r.post("/:jobId",protect,allowRoles("candidate"),apply);r.get("/my",protect,allowRoles("candidate"),myApplications);
r.get("/job/:jobId",protect,allowRoles("recruiter"),jobApplications);r.patch("/:id/status",protect,allowRoles("recruiter"),updateStatus);r.delete("/:id",protect,allowRoles("candidate"),withdraw);export default r;
