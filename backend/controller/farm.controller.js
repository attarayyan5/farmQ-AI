import Farm from '../models/farm.model.js'


/**
 * @desc    Create Farm
 * @route   POST /api/farm/regFarm
 * @access  Private (Farmer)
 */


export const createFarm=async(req,res)=>{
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
            longitude,}=req.body;


            if(!farmName || !crop || !state || !district || !village || !area){
                return res.status(400).json({
                    success:false,
                    message:"All fields are required"
                })
            }

            const existsFarm=await Farm.findOne({owner:req.user.userId});

            if(existsFarm){
                return res.status(400).json({
                    success:false,
                    message:"Farm already exists"
                })
            }

            const farm=await Farm.create({
                owner:req.user.userId,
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
                success:true,
                message:"Farm Registered successfully",
                farm
            })




    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

/**
 * @desc    Create Farm
 * @route   GET /api/farm/getFarm
 * @access  Private (Farmer)
 */

export const getMyFarm=async(req,res)=>{
    try {
        const farm=await Farm.findOne({owner:req.user.userId});

        if(!farm){
            return res.status(404).json({
                success:false,
                message:"Farm not found"
            })
        }

        return res.status(200).json({
            success: true,
            farm,
        });


} catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

/***
 * @desc update farmer
 * @route PUT /api/farm/updateFarm
 * @access Farmer
 */


export const updateFarm=async(req,res)=>{
    try {
        const farm=await Farm.findOne({owner:req.user.userId});

        if(!farm){
            return res.status(401).json({
                success:false,
                message:"Farm not found"
            
            })
        }

        const updatedFarm=await Farm.findByIdAndUpdate(farm._id,req.body,{
            new:true,
        })

        return res.status(200).json({
            success: true,
            message: "Farm updated successfully.",
            farm: updatedFarm,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}


/***
 * @desc Delete farm
 * @route DELETE /api/farm/deleteFarm
 * @access Farmer
 */

export const deleteFarm=async(req,res)=>{
    try {
        const farm=await Farm.findOne({owner:req.user.userId});

        if(!farm){
            return res.status(401).json({
                success:false,
                message:"Farm not found"
            
            })
        }

        await Farm.findByIdAndDelete(farm._id);

        return res.status(200).json({
            success:true,
            message:"Farm deleted successfully"
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
