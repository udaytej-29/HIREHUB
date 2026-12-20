import Application from "../models/Application.js";
import Job from "../models/Job.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {sendMail} from "../utils/mailer.js";
export const apply=asyncHandler(async(req,res)=>{
  const job=await Job.findOne({_id:req.params.jobId,status:"published"}).populate("recruiter","email name");
  if(!job) return res.status(404).json({message:"Job is unavailable"});
  if(!req.user.resumeUrl && !req.body.resumeUrl) return res.status(400).json({message:"Upload a PDF resume before applying"});
  try{
    const app=await Application.create({candidate:req.user.id,job:job.id,resumeUrl:req.body.resumeUrl||req.user.resumeUrl,coverLetter:req.body.coverLetter||""});
    await sendMail({to:job.recruiter.email,subject:"New HireHub application",text:`A candidate applied for ${job.title}.`});
    res.status(201).json({application:app,message:"Application submitted"});
  }catch(e){if(e.code===11000)return res.status(409).json({message:"You have already applied for this job"});throw e;}
});
export const myApplications=asyncHandler(async(req,res)=>res.json({applications:await Application.find({candidate:req.user.id}).populate({path:"job",populate:{path:"company",select:"name logo"}}).sort({appliedAt:-1})}));
export const jobApplications=asyncHandler(async(req,res)=>{
  const job=await Job.findOne({_id:req.params.jobId,recruiter:req.user.id});
  if(!job)return res.status(404).json({message:"Job not found"});
  res.json({applications:await Application.find({job:job.id}).populate("candidate","name email phone skills experience education resumeUrl").sort({appliedAt:-1})});
});
export const updateStatus=asyncHandler(async(req,res)=>{
  const app=await Application.findById(req.params.id).populate("candidate","email name").populate("job","title recruiter");
  if(!app)return res.status(404).json({message:"Application not found"});
  if(String(app.job.recruiter)!==String(req.user.id))return res.status(403).json({message:"Not your applicant"});
  const allowed=["Applied","Under Review","Shortlisted","Interview","Rejected","Hired"];
  if(!allowed.includes(req.body.status))return res.status(400).json({message:"Invalid status"});
  app.status=req.body.status;if(req.body.recruiterNotes!==undefined)app.recruiterNotes=req.body.recruiterNotes;await app.save();
  await sendMail({to:app.candidate.email,subject:"HireHub application update",text:`Your application for ${app.job.title} is now: ${app.status}.`});
  res.json({application:app});
});
export const withdraw=asyncHandler(async(req,res)=>{
  const app=await Application.findOneAndDelete({_id:req.params.id,candidate:req.user.id});
  if(!app)return res.status(404).json({message:"Application not found"});res.json({message:"Application withdrawn"});
});
