import User from "../models/User.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const profile=asyncHandler(async(req,res)=>res.json({user:await User.findById(req.user.id).select("-password")}));
export const updateProfile=asyncHandler(async(req,res)=>{
  const allowed=["name","phone","skills","experience","education"];
  const update={};for(const key of allowed)if(req.body[key]!==undefined)update[key]=req.body[key];
  const user=await User.findByIdAndUpdate(req.user.id,update,{new:true,runValidators:true}).select("-password");res.json({user});
});
export const uploadResume=asyncHandler(async(req,res)=>{
  if(!req.file)return res.status(400).json({message:"PDF resume required"});
  if(req.file.mimetype!=="application/pdf")return res.status(400).json({message:"Only PDF files are accepted"});
  const user=await User.findByIdAndUpdate(req.user.id,{resumeUrl:`/uploads/${req.file.filename}`},{new:true}).select("-password");res.json({user});
});
export const uploadAvatar=asyncHandler(async(req,res)=>{
  if(!req.file)return res.status(400).json({message:"Image required"});
  const user=await User.findByIdAndUpdate(req.user.id,{profilePicture:`/uploads/${req.file.filename}`},{new:true}).select("-password");res.json({user});
});
export const toggleSaved=asyncHandler(async(req,res)=>{
  const user=await User.findById(req.user.id);const id=req.params.jobId;
  const exists=user.savedJobs.some(x=>String(x)===id);
  user.savedJobs=exists?user.savedJobs.filter(x=>String(x)!==id):[...user.savedJobs,id];
  await user.save();res.json({saved:!exists,savedJobs:user.savedJobs});
});
export const savedJobs=asyncHandler(async(req,res)=>{
  const user=await User.findById(req.user.id).populate({path:"savedJobs",populate:{path:"company",select:"name logo"}});
  res.json({jobs:user.savedJobs});
});
