import {Router} from "express";
import {createCompany,getCompany,updateCompany,myCompany} from "../controllers/companyController.js";
import {protect,allowRoles} from "../middleware/authMiddleware.js";
const r=Router();r.get("/mine",protect,allowRoles("recruiter"),myCompany);r.put("/mine",protect,allowRoles("recruiter"),updateCompany);r.post("/",protect,allowRoles("recruiter"),createCompany);
r.get("/:id",getCompany);r.put("/:id",protect,allowRoles("recruiter"),updateCompany);export default r;
