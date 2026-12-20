import mongoose from "mongoose";
const schema=new mongoose.Schema({
  title:{type:String,required:true,trim:true},description:{type:String,required:true},
  requirements:[String],responsibilities:[String],
  company:{type:mongoose.Schema.Types.ObjectId,ref:"Company",required:true},
  recruiter:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  location:{type:String,required:true},salaryMin:{type:Number,min:0},salaryMax:{type:Number,min:0},
  jobType:{type:String,enum:["Full-time","Part-time","Contract","Internship","Remote"],default:"Full-time"},
  experienceLevel:{type:String,default:"Entry level"},category:String,skillsRequired:[String],
  applicationDeadline:Date,status:{type:String,enum:["published","closed","draft"],default:"published"}
},{timestamps:true});
schema.index({title:"text",location:"text",category:"text"});
export default mongoose.model("Job",schema);
