import jwt from 'jsonwebtoken'
import config from '../config/config.js'
import User from '../models/user.model.js'


export const generateAccessToken = (
    userId,
    role,
    sessionId
) => {

    return jwt.sign(
        {
            userId,
            role,
            sessionId,
        },
        config.ACCESS_TOKEN_SECRET,
        {
            expiresIn: "15m",
        }
    );

};

export const generateRefreshToken=(userId)=>{
    return jwt.sign(
        {userId},
        config.REFRESH_TOKEN_SECRET,
        {
            expiresIn:'7d'
        }
    );

};
