import {Router} from "express";
import {dashboard,users,jobs,applications,userStatus,deleteJobAdmin} from "../controllers/adminController.js";
import {protect,allowRoles} from "../middleware/authMiddleware.js";
const r=Router();r.use(protect,allowRoles("admin"));r.get("/dashboard",dashboard);r.get("/users",users);r.get("/jobs",jobs);r.get("/applications",applications);
r.patch("/users/:id/status",userStatus);r.delete("/jobs/:id",deleteJobAdmin);export default r;
