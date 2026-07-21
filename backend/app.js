import express from 'express'
const app=express();
import cookieParser from "cookie-parser";

import cors from 'cors'

app.use(cors({
  origin: 'http://localhost:5173', // Your Vite frontend URL
  credentials: true, // REQUIRED if you are using cookies
}));

app.use(express.json())
app.use(cookieParser());
import authRoute from './routes/auth.route.js'
import farmRoute from './routes/farm.route.js'
app.use('/api/auth',authRoute);
app.use('/api/farm',farmRoute);







export default app;