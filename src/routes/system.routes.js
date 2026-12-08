import express from "express";
import { getAbout, getHealth } from "../controller/system.controller";

const router=express.Router();
router.get("/api/v1/system/about",);
router.get("/api/v1/health/health",);
export default router;



