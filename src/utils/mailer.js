import nodemailer from "nodemailer";
export async function sendMail({to,subject,text,html}){
  if(!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return false;
  const transporter=nodemailer.createTransport({host:process.env.EMAIL_HOST||"smtp.gmail.com",
    port:Number(process.env.EMAIL_PORT||465),secure:Number(process.env.EMAIL_PORT||465)===465,
    auth:{user:process.env.EMAIL_USER,pass:process.env.EMAIL_PASS}});
  await transporter.sendMail({from:process.env.EMAIL_FROM||process.env.EMAIL_USER,to,subject,text,html});
  return true;
}
