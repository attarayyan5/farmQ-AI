import Worker from "../models/worker.model.js";

export const addWorker=async(req,res)=>{
    console.log("controller Reached")
    try{
        const {name}=req.body;
        const worker=await Worker.create({name,owner:req.user.userId});
        return res.status(201).json({
            success:true,
            worker
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        })

    }

}