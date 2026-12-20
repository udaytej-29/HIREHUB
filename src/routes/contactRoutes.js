import {Router} from "express";import {contact} from "../controllers/contactController.js";
const r=Router();r.post("/",contact);export default r;
