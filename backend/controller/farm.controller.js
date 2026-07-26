import Farm from "../models/farm.model.js";
import User from "../models/user.model.js";
import FarmOTP from "../models/farmOtp.model.js";

import { generateOTP } from "../util/generateOTP.js";
import farmCreatedEmail from "../services/templates/farmCreatedEmail.js";

import farmDeletedEmail from "../services/templates/farmDeletedEmail.js";
import farmUpdatedEmail from "../services/templates/farmUpdatedEmail.js";
import sendEmail from "../services/sendEmail.js";

import farmOTPEmail from "../services/templates/farmOTPEmail.js";



/**
 * @desc    Create Farm
 * @route   POST /api/farm/regFarm
 * @access  Private (Farmer)
 */


export const createFarm = async (req, res) => {
    try {
        const {
            farmName,
            crop,
            state,
            district,
            village,
            area,
            areaUnit,
            soilType,
            irrigationType,
            latitude,
            longitude, } = req.body;


        if (!farmName || !crop || !state || !district || !village || !area) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const existsFarm = await Farm.findOne({ owner: req.user.userId });

        if (existsFarm) {
            return res.status(400).json({
                success: false,
                message: "Farm already exists"
            })
        }

        const farm = await Farm.create({
            owner: req.user.userId,
            farmName,
            crop,
            state,
            district,
            village,
            area,
            areaUnit,
            soilType,
            irrigationType,
            latitude,
            longitude,
        })

        return res.status(201).json({
            success: true,
            message: "Farm Registered successfully",
            farm
        })




    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/**
 * @desc    Create Farm
 * @route   GET /api/farm/getFarm
 * @access  Private (Farmer)
 */
export const sendFarmOTP = async (req, res) => {

    try {

        const user = await User.findById(req.user.userId);

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found",
            });

        }

        const alreadyExists = await Farm.findOne({
            owner: user._id,
        });

        if (alreadyExists) {

            return res.status(400).json({
                success: false,
                message: "Farm already registered.",
            });

        }

        await FarmOTP.deleteMany({
            email: user.email,
        });

        const otp = generateOTP();

        await FarmOTP.create({

            email: user.email,

            otp,

            expiresAt: new Date(
                Date.now() + 5 * 60 * 1000
            ),

        });

        await sendEmail({

            to: user.email,

            subject: "Verify Your Farm Registration",

            html: farmOTPEmail(
                user.username,
                otp
            ),

        });

        return res.status(200).json({

            success: true,

            message:
                "OTP sent successfully to your email.",

        });

    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const verifyFarmOTP = async (req, res) => {

    try {

        const {

            otp,

            farmName,

            crop,

            state,

            district,

            village,

            area,

            areaUnit,

            soilType,

            irrigationType,

            latitude,

            longitude,

        } = req.body;

        const user = await User.findById(
            req.user.userId
        );

        const otpRecord =
            await FarmOTP.findOne({

                email: user.email,

            });

        if (!otpRecord) {

            return res.status(404).json({

                success: false,

                message: "OTP not found.",

            });

        }

        if (
            otpRecord.expiresAt <
            new Date()
        ) {

            await FarmOTP.deleteOne({
                _id: otpRecord._id,
            });

            return res.status(400).json({

                success: false,

                message: "OTP expired.",

            });

        }

        if (String(otpRecord.otp) !== String(otp).trim()) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        console.log("Entered OTP:", otp);
        console.log("DB OTP:", otpRecord.otp);
        console.log("Entered Type:", typeof otp);
        console.log("DB Type:", typeof otpRecord.otp);

        const farm = await Farm.create({

            owner: user._id,

            farmName,

            crop,

            state,

            district,

            village,

            area,

            areaUnit,

            soilType,

            irrigationType,

            latitude,

            longitude,

        });

        await FarmOTP.deleteOne({
            _id: otpRecord._id,
        });

        // ====Send OTP FOR FARM REG=====

        try {
            await sendEmail({
                to: user.email,
                subject: "🌾 Farm Registered to FarmQ AI",
                html: farmCreatedEmail(user, farm),
            });
        } catch (err) {
            console.log("Farm Create Email Email:", err.message);
        }

        return res.status(201).json({

            success: true,

            message:
                "Farm Registered Successfully",

            farm,

        });





    } catch (error) {

        return res.status(500).json({

            success: false,

            message: error.message,

        });

    }

};

export const getMyFarm = async (req, res) => {
    try {
        const farm = await Farm.findOne({ owner: req.user.userId });

        if (!farm) {
            return res.status(200).json({
                success: true,
                farm:null,
                message: "Farm not found"
            })
        }

        return res.status(200).json({
            success: true,
            farm,
        });


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

/***
 * @desc update farmer
 * @route PUT /api/farm/updateFarm
 * @access Farmer
 */


export const updateFarm = async (req, res) => {
    try {

        console.log("User:", req.user);
        console.log("Request Body:", req.body);

        const updatedFarm = await Farm.findOneAndUpdate(
            { owner: req.user.userId },
            {
                $set: req.body,
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        );
        const user = await User.findById(
            req.user.userId
        );

        if (!updatedFarm) {
            return res.status(404).json({
                success: false,
                message: "Farm not found",
            });
        }
        // =====EMAIL FOR UPDATED FARM==========
        try {
            await sendEmail({
                to: user.email,
                subject: "🌾 Your Farm Updated to FarmQ AI",
                html: farmUpdatedEmail(user, updatedFarm),
            });
            console.log("Sent Updatye Email")
        } catch (err) {
            console.log("Farm Update Email Email:", err.message);
        }


        return res.status(200).json({
            success: true,
            message: "Farm updated successfully",
            farm: updatedFarm,
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};


/***
 * @desc Delete farm
 * @route DELETE /api/farm/deleteFarm
 * @access Farmer
 */

export const deleteFarm = async (req, res) => {
    try {
        const farm = await Farm.findOne({ owner: req.user.userId });

        const user = await User.findById(
            req.user.userId
        );
        if (!farm) {
            return res.status(401).json({
                success: false,
                message: "Farm not found"

            })
        }

        await Farm.findByIdAndDelete(farm._id);

        // ========== Farm Deleted Email==========
        try {
            await sendEmail({
                to: user.email,
                subject: "🌾 Farm Registered to FarmQ AI",
                html: farmDeletedEmail(user, farm),
            });
        } catch (err) {
            console.log("Farm Create Email Email:", err.message);
        }

        return res.status(200).json({
            success: true,
            message: "Farm deleted successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
