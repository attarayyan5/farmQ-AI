import mongoose from "mongoose";

const workerSchema=new mongoose.Schema({
    name:{
        type:String
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        
    }
})

const Worker=mongoose.model("Worker",workerSchema)

export default Worker;