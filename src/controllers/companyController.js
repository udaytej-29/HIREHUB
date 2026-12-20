import Company from "../models/Company.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const createCompany=asyncHandler(async(req,res)=>{
  const existing=await Company.findOne({recruiter:req.user.id});
  if(existing)return res.status(409).json({message:"Company profile already exists; update it instead"});
  const company=await Company.create({...req.body,recruiter:req.user.id});res.status(201).json({company});
});
export const getCompany=asyncHandler(async(req,res)=>{
  const company=await Company.findById(req.params.id).populate("recruiter","name");if(!company)return res.status(404).json({message:"Company not found"});res.json({company});
});
export const updateCompany=asyncHandler(async(req,res)=>{
  const company=await Company.findOneAndUpdate({recruiter:req.user.id},req.body,{new:true,runValidators:true});
  if(!company)return res.status(404).json({message:"Company profile not found"});res.json({company});
});
export const myCompany=asyncHandler(async(req,res)=>res.json({company:await Company.findOne({recruiter:req.user.id})}));
