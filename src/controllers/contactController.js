import {asyncHandler} from "../utils/asyncHandler.js";
import {sendMail} from "../utils/mailer.js";
export const contact=asyncHandler(async(req,res)=>{
  const {name,email,message}=req.body;
  if(!name?.trim()||!email?.trim()||!message?.trim())return res.status(400).json({message:"Name, email and message are required"});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return res.status(400).json({message:"Enter a valid email"});
  const sent=await sendMail({to:process.env.CONTACT_TO||process.env.EMAIL_USER,subject:`HireHub contact from ${name}`,text:`From: ${name} (${email})\n\n${message}`});
  if(!sent)return res.status(503).json({message:"Email is not configured yet. Please try again later."});
  res.json({message:"Message sent successfully"});
});
