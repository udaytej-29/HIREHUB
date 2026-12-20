import {Router} from "express";
import {profile,updateProfile,uploadResume,uploadAvatar,toggleSaved,savedJobs} from "../controllers/userController.js";
import {protect,allowRoles} from "../middleware/authMiddleware.js";
import {upload} from "../middleware/uploadMiddleware.js";
const r=Router();r.use(protect,allowRoles("candidate"));r.get("/profile",profile);r.put("/profile",updateProfile);
r.post("/resume",upload.single("resume"),uploadResume);r.post("/avatar",upload.single("avatar"),uploadAvatar);
r.post("/saved-jobs/:jobId",toggleSaved);r.get("/saved-jobs",savedJobs);export default r;
