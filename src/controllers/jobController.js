import Job from "../models/Job.js";
import Company from "../models/Company.js";
import Application from "../models/Application.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const listJobs=asyncHandler(async(req,res)=>{
  const {q,location,category,jobType,experienceLevel,page=1,limit=12}=req.query;
  const filter={status:"published"};
  if(q) filter.$or=[{title:{$regex:q,$options:"i"}},{category:{$regex:q,$options:"i"}}];
  if(location) filter.location={$regex:location,$options:"i"};
  if(category) filter.category=category;if(jobType) filter.jobType=jobType;if(experienceLevel) filter.experienceLevel=experienceLevel;
  const p=Math.max(1,Number(page)),l=Math.min(50,Math.max(1,Number(limit)));
  const [jobs,total]=await Promise.all([Job.find(filter).populate("company","name logo location").sort({createdAt:-1}).skip((p-1)*l).limit(l),Job.countDocuments(filter)]);
  res.json({jobs,total,page:p,pages:Math.ceil(total/l)});
});
export const getJob=asyncHandler(async(req,res)=>{
  const job=await Job.findById(req.params.id).populate("company").populate("recruiter","name");
  if(!job) return res.status(404).json({message:"Job not found"});res.json({job});
});
export const createJob=asyncHandler(async(req,res)=>{
  const company=await Company.findOne({recruiter:req.user.id});
  if(!company) return res.status(400).json({message:"Create your company profile before posting a job"});
  const job=await Job.create({...req.body,company:company.id,recruiter:req.user.id});res.status(201).json({job});
});
export const updateJob=asyncHandler(async(req,res)=>{
  const job=await Job.findOneAndUpdate({_id:req.params.id,recruiter:req.user.id},req.body,{new:true,runValidators:true});
  if(!job) return res.status(404).json({message:"Job not found or not yours"});res.json({job});
});
export const deleteJob=asyncHandler(async(req,res)=>{
  const job=await Job.findOneAndDelete({_id:req.params.id,recruiter:req.user.id});
  if(!job) return res.status(404).json({message:"Job not found or not yours"});
  await Application.deleteMany({job:job.id});res.json({message:"Job deleted"});
});
export const myJobs=asyncHandler(async(req,res)=>res.json({jobs:await Job.find({recruiter:req.user.id}).populate("company","name logo").sort({createdAt:-1})}));
