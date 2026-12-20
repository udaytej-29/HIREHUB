import mongoose from "mongoose";
const schema=new mongoose.Schema({
  candidate:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  job:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true},
  resumeUrl:{type:String,required:true},coverLetter:{type:String,default:""},
  status:{type:String,enum:["Applied","Under Review","Shortlisted","Interview","Rejected","Hired"],default:"Applied"},
  recruiterNotes:String,appliedAt:{type:Date,default:Date.now}
},{timestamps:true});
schema.index({candidate:1,job:1},{unique:true});
export default mongoose.model("Application",schema);
