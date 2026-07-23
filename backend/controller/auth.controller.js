import User from '../models/user.model.js';
import { generateAccessToken,generateRefreshToken } from '../util/generateToken.js';
import Farm from '../models/farm.model.js';
import jwt from 'jsonwebtoken'
import config from '../config/config.js'

import  sendEmail  from '../services/sendEmail.js';
import welcomeEmail from '../services/templates/welcomeEmail.js';

export const register=async(req,res)=>{
    try {
        
        const {username,email,password,phone}=req.body;

        if(!username || !email || !password || !phone){
            return res.status(401).json({
                message:"ALL FIELDS ARE REQUIRED"

            })
        }

        const isAlreadyExist=await User.findOne({email});

        if(isAlreadyExist){
            return res.status(401).json({
                message:"USER ALREADY EXIST"
            })
        }
    const user  =  await User.create({
            username,
            email,
            phone,
            password,
            
        })

        //generated Both accesstoken and refresh token and refreshtoken is going to store in db while the access token in response


        const accessToken=generateAccessToken(user._id,user.role);
        const refreshToken=generateRefreshToken(user._id);

        user.refreshToken=refreshToken;
        await user.save();

        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            maxAge:7*24*60*60*1000
        })
    res.status(201).json({
        success:true,
        message:"USER REGISTERED SUCCESSFULLY",
        user:{
                id: user._id,
                username: user.username,
                email: user.email,
                phone:user.phone,
                role: user.role
        },
        accessToken,
        
    })
    try {
    await sendEmail({
        to: user.email,
        subject: "🌾 Welcome to SmartFarm AI",
        html: welcomeEmail(user),
    });
} catch (err) {
    console.log("Welcome Email:", err.message);
}

    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
}
export const login=async(req,res)=>{
    try{

        const {email,password}=req.body;

        if(!email || !password){
        return   res.status(401).json({
                message:"ALL FIELDS ARE REQUIRED"
            });
        }

        const user=await User.findOne({email});

        if(!user){
        return res.status(401).json({
                message:"Invalid Credentials"
            });
        }

        const isPasswordMatch=await user.comparePassword(password);

        if(!isPasswordMatch){
            return    res.status(401).json({
                message:"Invalid Credentials"
            });

        }

        const accessToken=generateAccessToken(user._id,user.role);
        const refreshToken=generateRefreshToken(user._id);


        await User.findByIdAndUpdate(user._id, {
    refreshToken,
});

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            accessToken,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });



    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }

}

export const profile=async(req,res)=>{
    try {
        const user=await User.findById(req.user.userId);
        const farm=await Farm.findOne({owner:req.user.userId})
        if(!user){
            return res.status(401).json({
                message:"User Not Found"
            })
        }
        const farmName=farm.farmName
        res.status(200).json({
            success:true,
            user,
            farmName
            
        })

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }

}

export const refreshAccessToken=async(req,res)=>{
    try {
        const refreshToken=req.cookies.refreshToken;

        if(!refreshToken){
            return res.status(401).json({
                success:false,
                message:"UNAUTHORIZED"
        } )
        }


        const decoded=jwt.verify(refreshToken,config.REFRESH_TOKEN_SECRET);

        const user=await User.findById(decoded.userId);

        if (
            !user ||
            user.refreshToken !== refreshToken
        ) {
            return res.status(403).json({
                success: false,
                message: "Invalid refresh token"
            });
        }


        const accessToken=generateAccessToken(user._id,user.role);

        return res.status(200).json({
            success: true,
            accessToken
        });


    } catch (error) {
          return res.status(403).json({
            success: false,
            message: error.message
        });
    }
}

export const logout=async(req,res)=>{
    try{
        const refreshToken=req.cookies.refreshToken;

        if(refreshToken){
            await User.findOneAndUpdate({refreshToken},{
                refreshToken:null
            })
        }

        res.clearCookie("refreshToken");

        return res.status(200).json({
            success:true,
            message:"Logged out successfully"
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })

    }
}

export const getMe = async (req, res) => {
    try {

        console.log("INSIDE GETME",req.user)
        const user = await User.findById(
            req.user.userId
        ).select("-password -refreshToken");

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};