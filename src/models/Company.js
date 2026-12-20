import mongoose from "mongoose";
const schema=new mongoose.Schema({
  name:{type:String,required:true,trim:true},logo:String,description:String,website:String,
  location:String,industry:String,recruiter:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}
},{timestamps:true});
schema.index({recruiter:1},{unique:true});
export default mongoose.model("Company",schema);
