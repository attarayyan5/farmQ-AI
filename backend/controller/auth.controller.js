import User from '../models/user.model.js';
import { generateAccessToken, generateRefreshToken } from '../util/generateToken.js';
import Farm from '../models/farm.model.js';
import jwt from 'jsonwebtoken'
import config from '../config/config.js'

import sendEmail from '../services/sendEmail.js';
import welcomeEmail from '../services/templates/welcomeEmail.js';
import {
    uploadImage,
    deleteImage,
} from "../services/imagekit.service.js";

/**
 * @desc    Register New User
 * @route   POST /api/auth/register
 * @access  Private
 */

export const register = async (req, res) => {
    try {

        const { username, email, password, phone } = req.body;

        if (!username || !email || !password || !phone) {
            return res.status(401).json({
                message: "ALL FIELDS ARE REQUIRED"

            })
        }

        const isAlreadyExist = await User.findOne({ email });

        if (isAlreadyExist) {
            return res.status(401).json({
                message: "USER ALREADY EXIST"
            })
        }
        const user = await User.create({
            username,
            email,
            phone,
            password,

        })

        //generated Both accesstoken and refresh token and refreshtoken is going to store in db while the access token in response


        const accessToken = generateAccessToken(user._id, user.role);
        const refreshToken = generateRefreshToken(user._id);

        user.refreshToken = refreshToken;
        await user.save();

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
        res.status(201).json({
            success: true,
            message: "USER REGISTERED SUCCESSFULLY",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                phone: user.phone,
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
            message: error.message
        })

    }
}
/**
 * @desc    login User
 * @route   POST /api/auth/login
 * @access  Private
 */
export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(401).json({
                message: "ALL FIELDS ARE REQUIRED"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid Credentials"
            });
        }

        const isPasswordMatch = await user.comparePassword(password);

        if (!isPasswordMatch) {
            return res.status(401).json({
                message: "Invalid Credentials"
            });

        }

        const accessToken = generateAccessToken(user._id, user.role);
        const refreshToken = generateRefreshToken(user._id);


        await User.findByIdAndUpdate(user._id, {
            refreshToken,
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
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



    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

}
/**
 * @desc    Fetch User Profile Information
 * @route   GET /api/auth/profile
 * @access  Private
 */
export const profile = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);
        const farm = await Farm.findOne({ owner: req.user.userId })
        if (!user) {
            return res.status(401).json({
                message: "User Not Found"
            })
        }
        const farmName = farm.farmName
        res.status(200).json({
            success: true,
            user,
            farmName

        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

}

/**
 * @desc    Upload User Profile Image
 * @route   PUT /api/auth/uploadProfile
 * @access  Private
 */

export const uploadProfileImage =
    async (req, res) => {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Please upload an image.",
                });
            }

            const user =
                await User.findById(
                    req.user.userId
                );
            console.log("========== DEBUG ==========");
            console.log(req.file);
            console.log(req.user);
            console.log("===========================");
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found.",
                });
            }

            if (user.profileImageId) {
                await deleteImage(
                    user.profileImageId
                );
            }

            let uploaded;


                uploaded = await uploadImage(
                    req.file.buffer,
                    `profile-${Date.now()}`,
                    "/SmartFarmAI/Profile"
                );

                console.log(uploaded);


            user.profileImage = uploaded.url;
            user.profileImageId = uploaded.fileId;

            await user.save();

            res.status(200).json({
                success: true,
                message:
                    "Profile image uploaded successfully.",
                profileImage:
                    uploaded.url,
                user,
            });
        } catch (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: error.message,
                stack: error.stack,
            });
        }
    };

/**
 * @desc    Update User Profile
 * @route   PUT /api/auth/updateProfile
 * @access  Private
 */

export const updateProfile = async (req, res) => {
    try {

        const {
            username,
            phone,
        } = req.body;

        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Update only provided fields
        if (username) user.username = username;
        if (phone) user.phone = phone;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            user,
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

/**
 * @desc    refresh the access TOken
 * @route   POST /api/auth/refreshAccessToken
 * @access  Private
 */

export const refreshAccessToken = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "UNAUTHORIZED"
            })
        }


        const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

        const user = await User.findById(decoded.userId);

        if (
            !user ||
            user.refreshToken !== refreshToken
        ) {
            return res.status(403).json({
                success: false,
                message: "Invalid refresh token"
            });
        }


        const accessToken = generateAccessToken(user._id, user.role);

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

/**
 * @desc    logout user
 * @route   POST /api/auth/logout
 * @access  Private
 */

export const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            await User.findOneAndUpdate({ refreshToken }, {
                refreshToken: null
            })
        }

        res.clearCookie("refreshToken");

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })

    }
}

/**
 * @desc    fetch User Information
 * @route   GET /api/auth/me
 * @access  Private
 */

export const getMe = async (req, res) => {
    try {

        console.log("INSIDE GETME", req.user)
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