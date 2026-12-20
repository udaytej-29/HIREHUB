import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import jobRoutes from "./src/routes/jobRoutes.js";
import applicationRoutes from "./src/routes/applicationRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import companyRoutes from "./src/routes/companyRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import contactRoutes from "./src/routes/contactRoutes.js";
import { notFound, errorHandler } from "./src/middleware/errorMiddleware.js";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "public");
app.use(helmet({crossOriginResourcePolicy:{policy:"cross-origin"}}));
app.use(cors({origin: process.env.CLIENT_URL?.split(",") || true, credentials:true}));
app.use(express.json({limit:"2mb"}));
app.use(express.urlencoded({extended:true}));
app.use("/api", rateLimit({windowMs:15*60*1000,max:300,standardHeaders:true,legacyHeaders:false}));
app.get("/api/health", (_req,res)=>res.json({status:"ok",service:"HireHub API"}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));
app.use("/api/auth",authRoutes);
app.use("/api/jobs",jobRoutes);
app.use("/api/applications",applicationRoutes);
app.use("/api/users",userRoutes);
app.use("/api/companies",companyRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/contact",contactRoutes);

// Serve the frontend from the same service (SpendWise-style structure).
app.use(express.static(PUBLIC_DIR));
app.get("/", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "index.html")));

app.use(notFound);
app.use(errorHandler);

const PORT=process.env.PORT || 5001;
connectDB().then(()=>app.listen(PORT,()=>console.log(`HireHub API listening on ${PORT}`)))
  .catch(err=>{console.error("Database connection failed:",err.message);process.exit(1);});
