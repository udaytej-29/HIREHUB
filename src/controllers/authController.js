import bcrypt from "bcryptjs";
import {body,validationResult} from "express-validator";
import User from "../models/User.js";
import {makeToken} from "../utils/token.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const registerValidation=[body("name").trim().notEmpty(),body("email").isEmail(),body("password").isLength({min:8}),body("role").optional().isIn(["candidate","recruiter"])];
export const register=asyncHandler(async(req,res)=>{
  const errors=validationResult(req);if(!errors.isEmpty()) return res.status(400).json({errors:errors.array()});
  const {name,email,password,role="candidate"}=req.body;
  if(await User.findOne({email})) return res.status(409).json({message:"Email already registered"});
  const user=await User.create({name,email,password:await bcrypt.hash(password,12),role});
  res.status(201).json({token:makeToken(user.id),user:{id:user.id,name:user.name,email:user.email,role:user.role}});
});
export const login=asyncHandler(async(req,res)=>{
  const {email,password}=req.body;
  const user=await User.findOne({email:email?.toLowerCase()}).select("+password");
  if(!user || !user.active || !(await bcrypt.compare(password||"",user.password))) return res.status(401).json({message:"Invalid email or password"});
  res.json({token:makeToken(user.id),user:{id:user.id,name:user.name,email:user.email,role:user.role}});
});
export const me=asyncHandler(async(req,res)=>res.json({user:req.user}));
