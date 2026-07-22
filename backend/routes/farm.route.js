import express from "express";

import {
    sendFarmOTP,
    verifyFarmOTP,
    getMyFarm,
    updateFarm,
    deleteFarm,
} from "../controller/farm.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/sendFarmOTP", protect, sendFarmOTP);

router.post("/verifyFarmOTP", protect, verifyFarmOTP);

router.get("/getMyFarm", protect, getMyFarm);

router.put("/updateFarm", protect, updateFarm);

router.delete("/deleteFarm", protect, deleteFarm);

export default router;