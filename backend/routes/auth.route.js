import express from 'express'
const router=express.Router();
import { register,login,refreshAccessToken,logout,getMe,profile,updateProfile ,uploadProfileImage} from '../controller/auth.controller.js';
import { addWorker } from '../controller/worker.controller.js';

import { protect, isAdmin } from '../middleware/auth.middleware.js';

import { logoutAllDevices } from '../controller/auth.controller.js';

import upload from "../middleware/multer.middleware.js";


/**
 * POST-api/auth/register
 * -registering User
 */

router.post('/register',register);

/**
 * POST-api/auth/login
 * -login User
 */

router.post('/login',login);

/**
 * POST-api/auth/refresh
*/

router.post('/refresh-token',refreshAccessToken);

/**
 * POST-api/auth/logout
*/

router.post('/logout',logout);

router.post('/logoutAll',protect,logoutAllDevices)
/**
 * GET-api/auth/me
*/

router.get('/me',protect,getMe);



router.get('/profile',protect,profile)

router.put('/updateProfile',protect,updateProfile)

router.put(
    "/uploadProfile",
    protect,
    upload.single("profile"),
    uploadProfileImage
);

export default router;