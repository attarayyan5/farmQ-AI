import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    refreshToken:{
        type:String,
        required:true
    },

    deviceName:String,

    browser:String,

    os:String,

    ip:String,

    userAgent:String,

    expiresAt:Date,

    lastActive:{
        type:Date,
        default:Date.now
    },

    isRevoked:{
        type:Boolean,
        default:false
    },
    revokedAt:{
        type:Date,
        default:Date.now
    }

},
{
    timestamps:true
});

export default mongoose.model(
"Session",
sessionSchema
);