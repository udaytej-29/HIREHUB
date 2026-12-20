import {Router} from "express";
import {register,login,me,registerValidation} from "../controllers/authController.js";
import {protect} from "../middleware/authMiddleware.js";
const r=Router();r.post("/register",registerValidation,register);r.post("/login",login);r.get("/me",protect,me);export default r;
