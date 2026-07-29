import User from "../models/user.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../util/generateToken.js";
import Farm from "../models/farm.model.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";

import sendEmail from "../services/sendEmail.js";
import welcomeEmail from "../services/templates/welcomeEmail.js";

import {
  uploadImage,
  deleteImage,
} from "../services/imagekit.service.js";

import Session from "../models/session.model.js";
import { hashToken } from "../util/hashToken.js";

export const register = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;

    if (!username || !email || !password || !phone) {
      return res.status(401).json({
        message: "ALL FIELDS ARE REQUIRED",
      });
    }

    const isAlreadyExist = await User.findOne({ email });

    if (isAlreadyExist) {
      return res.status(401).json({
        message: "USER ALREADY EXIST",
      });
    }
    const user = await User.create({
      username,
      email,
      phone,
      password,
    });

    //generated Both accesstoken and refresh token and refreshtoken is going to store in db while the access token in response

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    await Session.create({
      userId: user._id,
      refreshToken: hashToken(refreshToken),

      deviceName:
        req.headers["sec-ch-ua-platform"] ||
        "Unknown Device",

      browser:
        req.headers["user-agent"],
      os:
        req.headers["sec-ch-ua-platform"] ||
        "Unknown",
      ip: req.ip,

      userAgent:
        req.headers["user-agent"],

      expiresAt: new Date(
        Date.now() +
        7 * 24 * 60 * 60 * 1000
      )
    })



    res.cookie("refreshToken", refreshToken, {

      httpOnly: true,

      secure:
        process.env.NODE_ENV === "production",

      sameSite: "strict",

      maxAge:
        7 * 24 * 60 * 60 * 1000,

    });
    res.status(201).json({
      success: true,
      message: "USER REGISTERED SUCCESSFULLY",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
      accessToken,
    });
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
      message: error.message,
    });
  }
};
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(401).json({
        message: "ALL FIELDS ARE REQUIRED",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid Credentials",
      });
    }

    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        message: "Invalid Credentials",
      });
    }

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    await Session.create({

      userId: user._id,

      refreshToken:
        hashToken(refreshToken),

      deviceName:
        req.headers["sec-ch-ua-platform"] ||
        "Unknown Device",

      browser:
        req.headers["user-agent"],

      os:
        req.headers["sec-ch-ua-platform"] ||
        "Unknown",

      ip: req.ip,

      userAgent:
        req.headers["user-agent"],

      expiresAt:
        new Date(
          Date.now() +
          7 * 24 * 60 * 60 * 1000
        )

    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const profile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select(
      "-password -refreshToken",
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const farm = await Farm.findOne({
      owner: req.user.userId,
    });

    const farmName = farm?.farmName || null;

    return res.status(200).json({
      success: true,
      user,
      farmName,
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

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

    // Username already taken
    if (username && username !== user.username) {

      const exists = await User.findOne({ username });

      if (exists) {
        return res.status(400).json({
          success: false,
          message: "Username already exists.",
        });
      }

      user.username = username;
    }

    // Phone already taken
    if (phone && phone !== user.phone) {

      const exists = await User.findOne({ phone });

      if (exists) {
        return res.status(400).json({
          success: false,
          message: "Phone number already exists.",
        });
      }

      user.phone = phone;
    }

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

export const uploadProfileImage = async (
  req,
  res
) => {
  try {

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an image.",
      });
    }

    const user = await User.findById(
      req.user.userId
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Delete previous image
    if (user.profileImageId) {
      await deleteImage(
        user.profileImageId
      );
    }

    // Upload new image
    const uploaded = await uploadImage(
      req.file.buffer,
      `profile-${Date.now()}`,
      "/SmartFarmAI/Profile"
    );

    user.profileImage = uploaded.url;
    user.profileImageId = uploaded.fileId;

    await user.save();

    return res.status(200).json({
      success: true,
      message:
        "Profile image uploaded successfully.",
      profileImage: uploaded.url,
      user,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const refreshAccessToken = async (req, res) => {
  try {

    // ================================
    // Read Refresh Token
    // ================================

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing.",
      });
    }

    // ================================
    // Verify JWT
    // ================================

    let decoded;

    try {
      decoded = jwt.verify(
        refreshToken,
        config.REFRESH_TOKEN_SECRET
      );
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired refresh token.",
      });
    }

    // ================================
    // Find Session
    // ================================

    const session = await Session.findOne({
      userId: decoded.userId,
      refreshToken: hashToken(refreshToken),
    });

    if (!session) {
      return res.status(401).json({
        success: false,
        message: "Session not found.",
      });
    }

    // ================================
    // Check Revoked
    // ================================

    if (session.revoked) {
      return res.status(401).json({
        success: false,
        message: "Session revoked.",
      });
    }

    // ================================
    // Check Expiry
    // ================================

    if (session.expiresAt < new Date()) {

      session.revoked = true;
      session.revokedAt = new Date();

      await session.save();

      return res.status(401).json({
        success: false,
        message: "Session expired.",
      });
    }

    // ================================
    // Get User
    // ================================

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // ================================
    // Generate New Tokens
    // ================================

    const accessToken = generateAccessToken(
      user._id,
      user.role
    );

    const newRefreshToken = generateRefreshToken(
      user._id
    );

    // ================================
    // Rotate Refresh Token
    // ================================

    session.refreshToken = hashToken(newRefreshToken);

    session.lastActive = new Date();

    session.expiresAt = new Date(
      Date.now() + 7 * 24 * 60 * 60 * 1000
    );

    await session.save();

    // ================================
    // Set Cookie
    // ================================

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ================================
    // Response
    // ================================

    return res.status(200).json({
      success: true,
      accessToken,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return res.status(403).json({
        message: "User Already Logged Out"
      })
    }
    await Session.findOneAndUpdate(
      {
        refreshToken: hashToken(refreshToken),
      },
      {
        isRevoked: true,
        revokedAt: new Date(),
      }
    );

    res.clearCookie("refreshToken");

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * @desc Logout from all devices
 * @route POST /api/auth/logout-all
 * @access Private
 */

export const logoutAllDevices = async (req, res) => {

  try {

    // Revoke every active session of this user
    const result = await Session.updateMany(
      {
        userId: req.user.userId,
        isRevoked: false,
      },
      {
        $set: {
          isRevoked: true,
          revokedAt: new Date(),
        },
      }
    );

    // Clear refresh token cookie from current browser
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out from all devices successfully.",
      revokedSessions: result.modifiedCount,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const getMe = async (req, res) => {
  try {
    console.log("INSIDE GETME", req.user);
    const user = await User.findById(req.user.userId).select(
      "-password -refreshToken",
    );

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
