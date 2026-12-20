import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true},
  password:{type:String,required:true,select:false},
  role:{type:String,enum:["candidate","recruiter","admin"],default:"candidate"},
  phone:{type:String,trim:true},profilePicture:{type:String},resumeUrl:{type:String},
  skills:[String],experience:{type:String},education:{type:String},
  savedJobs:[{type:mongoose.Schema.Types.ObjectId,ref:"Job"}],
  active:{type:Boolean,default:true}
},{timestamps:true});
export default mongoose.model("User",userSchema);
