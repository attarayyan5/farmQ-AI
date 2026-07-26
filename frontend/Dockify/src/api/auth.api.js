import api from './api.js'


//register User

export const registerUser=async(userData)=>{
    const response=await api.post('/auth/register',userData);
    return response.data
}


//login User

export const loginUser=async(userData)=>{
    const response=await api.post('/auth/login',userData)
    return response.data
}

// Get Logged In User

export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};;


//logout User

export const logoutUser=async()=>{
    const response=await api.post('/auth/logout');
    return response.data
}

// Refresh Access Token
export const refreshAccessToken = async () => {
    const response = await api.post("/auth/refresh-token");
    return response.data;
};

//User Profile

export const profile=async()=>{
    const response=await api.get('/auth/profile');
    return response.data
}