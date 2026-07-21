import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import User from '../models/user.model.js'

export const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );

        req.user = decoded;

        console.log("Decoded User:", req.user);

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

export const isAdmin=async(req,res,next)=>{
    try{
        const user=await User.findById(req.user.userId);
        console.log(user)
        if(!user){
            return res.status(401).json({
                message:"Unauthorized User"
            });
        }

        

        if (
        req.user.role !== "admin" &&
        req.user.role !== "super-admin"
    ) {
        return res.status(403).json({
            success: false,
            message: "Admin access required",
        });
    }

        next();

    }catch(error){
        return res.status(500).json({
        success: false,
        message: error.message,
    });
    }

}


export const isSuperAdmin=async(req,res,next)=>{
    const user=await User.findById(req.user.userId);
        console.log(user)
        if(!user){
            return res.status(401).json({
                message:"Unauthorized User"
            });
        }

        if(req.user.role !== "super-admin"){
            return res.status(401).json({
                message:"Unauthorized User"
            
            })
        }
        next();
}