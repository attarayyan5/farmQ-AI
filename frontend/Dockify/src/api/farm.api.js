import api from './api.js'



// ==============================
// Send OTP for Farm Registration
// ==============================

export const sendFarmOTP=async()=>{

    const response=await api.post('/farm/sendFarmOTP');
    return response.data

}

// ====================================
// Verify OTP & Register Farm
// ====================================


export const verifyOTPAndCreateFarm=async(farmData)=>{
    const response = await api.post('/farm/verifyFarmOTP',farmData);

    return response.data;
}

// ==============================
// Get Logged In User's Farm
// ==============================

export const getMyFarm=async()=>{
    const response = await api.get("/farm/getMyFarm");
    return response.data;}

    // ==============================
// Update Farm
// ==============================
export const updateFarm=async(userData)=>{
    const response= await api.put('/farm/updateFarm',userData);
    return response.data;
}


// ==============================
// Delete Farm
// ==============================

export const deleteFarm = async () => {
    const response = await api.delete(
        "/farm/deleteFarm"
    );

    return response.data;
};