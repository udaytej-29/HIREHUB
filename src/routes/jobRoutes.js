import {Router} from "express";
import {listJobs,getJob,createJob,updateJob,deleteJob,myJobs} from "../controllers/jobController.js";
import {protect,allowRoles} from "../middleware/authMiddleware.js";
const r=Router();r.get("/",listJobs);r.get("/mine",protect,allowRoles("recruiter"),myJobs);r.get("/:id",getJob);
r.post("/",protect,allowRoles("recruiter"),createJob);r.put("/:id",protect,allowRoles("recruiter"),updateJob);r.delete("/:id",protect,allowRoles("recruiter"),deleteJob);export default r;
