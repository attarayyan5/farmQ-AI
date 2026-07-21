import express from 'express'
const router=express.Router();

import { createFarm,getMyFarm,updateFarm,deleteFarm } from "../controller/farm.controller.js";
import { protect } from '../middleware/auth.middleware.js';
/**
 * create farm
 */

router.post('/createFarm',protect,createFarm);

router.get('/getMyFarm',protect,getMyFarm);

router.put('/updateFarm',protect,updateFarm);

router.delete('/deleteFarm',protect,deleteFarm);

export default router;
