import  {getCurrentUser,loginUser,logoutUser,registerUser} from '../api/auth.api'

import { createAsyncThunk } from "@reduxjs/toolkit";


//Login

export const login= createAsyncThunk('auth/login', 
    async(userData,thunkAPI)=>{
        try{
            const res=await loginUser(userData);

                localStorage.setItem(
                "accessToken",
                res.accessToken
            );
            
            return res.user;

        }catch(error){
            return thunkAPI.rejectWithValue(
                error.response?.data?.message
            );

        }
    }
);

export const register=createAsyncThunk('auth/register',
        async(userData,thunkAPI)=>{
        try {

            const res = await registerUser(userData);

            localStorage.setItem(
                "accessToken",
                res.accessToken
            );

            return res.user;

        } catch (error) {

            return thunkAPI.rejectWithValue(
                error.response?.data?.message
            );

        }
        }
);


// LOAD USER

export const loadUser = createAsyncThunk(
    "auth/loadUser",
    async (_, thunkAPI) => {
        try {

            const res = await getCurrentUser();

            return res.user;

        } catch (error) {

            return thunkAPI.rejectWithValue(
                error.response?.data?.message
            );

        }
    }
);

export const logout = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        try {

            await logoutUser();

            localStorage.removeItem("accessToken");

            return true;

        } catch (error) {

            return thunkAPI.rejectWithValue(
                error.response?.data?.message
            );

        }
    }
);