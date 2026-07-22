import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    farm: null,

    loading: false,

    error: null,

    success: null,

    otpSent: false,
};

const farmSlice = createSlice({
    name: "farm",

    initialState,

    reducers: {

        // =========================
        // Loading
        // =========================
        setFarmLoading: (state, action) => {
            state.loading = action.payload;
        },

        // =========================
        // Store Farm
        // =========================
        setFarm: (state, action) => {
            state.farm = action.payload;
            state.loading = false;
            state.error = null;
        },

        // =========================
        // OTP Sent
        // =========================
        setOtpSent: (state, action) => {
            state.otpSent = action.payload;
        },

        // =========================
        // Success
        // =========================
        setFarmSuccess: (state, action) => {
            state.success = action.payload;
            state.error = null;
            state.loading = false;
        },

        clearFarmSuccess: (state) => {
            state.success = null;
        },

        // =========================
        // Error
        // =========================
        setFarmError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },

        clearFarmError: (state) => {
            state.error = null;
        },

        // =========================
        // Clear Farm
        // =========================
        clearFarm: (state) => {
            state.farm = null;
            state.loading = false;
            state.error = null;
            state.success = null;
            state.otpSent = false;
        },
    },
});

export const {
    setFarmLoading,
    setFarm,
    setOtpSent,
    setFarmSuccess,
    clearFarmSuccess,
    setFarmError,
    clearFarmError,
    clearFarm,
} = farmSlice.actions;

export default farmSlice.reducer;