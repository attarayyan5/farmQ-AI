import express from 'express'
const router=express.Router();
import { register,login,refreshAccessToken,logout,getMe } from '../controller/auth.controller.js';
import { addWorker } from '../controller/worker.controller.js';

import { protect, isAdmin } from '../middleware/auth.middleware.js';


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

/**
 * GET-api/auth/me
*/

router.get('/me',protect,getMe);


router.post('/add-worker',protect,isAdmin,addWorker);

export default router;