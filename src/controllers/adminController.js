import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const dashboard=asyncHandler(async(req,res)=>{
  const [users,recruiters,candidates,jobs,applications]=await Promise.all([
    User.countDocuments(),User.countDocuments({role:"recruiter"}),User.countDocuments({role:"candidate"}),
    Job.countDocuments(),Application.countDocuments()]);
  res.json({stats:{users,recruiters,candidates,jobs,applications}});
});
export const users=asyncHandler(async(req,res)=>res.json({users:await User.find().select("-password").sort({createdAt:-1}).limit(500)}));
export const jobs=asyncHandler(async(req,res)=>res.json({jobs:await Job.find().populate("company","name").populate("recruiter","name email").sort({createdAt:-1}).limit(500)}));
export const applications=asyncHandler(async(req,res)=>res.json({applications:await Application.find().populate("candidate","name email").populate("job","title").sort({appliedAt:-1}).limit(500)}));
export const userStatus=asyncHandler(async(req,res)=>{
  if(String(req.user.id)===req.params.id)return res.status(400).json({message:"You cannot deactivate your own account"});
  const user=await User.findByIdAndUpdate(req.params.id,{active:Boolean(req.body.active)},{new:true}).select("-password");
  if(!user)return res.status(404).json({message:"User not found"});res.json({user});
});
export const deleteJobAdmin=asyncHandler(async(req,res)=>{
  const job=await Job.findByIdAndDelete(req.params.id);if(!job)return res.status(404).json({message:"Job not found"});
  await Application.deleteMany({job:job.id});res.json({message:"Job removed"});
});
