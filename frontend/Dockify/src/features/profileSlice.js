import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  farmName: null,
  loading: false,
  error: null,
  success: null,
};

const profileSlice = createSlice({
  name: "profile",

  initialState,

  reducers: {
    // ===============================
    // Loading
    // ===============================
    setProfileLoading: (state, action) => {
      state.loading = action.payload;
    },

    // ===============================
    // Store Profile
    // ===============================
    setProfile: (state, action) => {
      state.user = action.payload.user;
      state.farmName = action.payload.farmName || null;

      state.loading = false;
      state.error = null;
    },

    // ===============================
    // Success
    // ===============================
    setProfileSuccess: (state, action) => {
      state.success = action.payload;
      state.loading = false;
      state.error = null;
    },

    clearProfileSuccess: (state) => {
      state.success = null;
    },

    // ===============================
    // Error
    // ===============================
    setProfileError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    clearProfileError: (state) => {
      state.error = null;
    },

    // ===============================
    // Clear Profile
    // ===============================
    clearProfile: (state) => {
      state.user = null;
      state.farmName = null;
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },
});

export const {
  setProfileLoading,
  setProfile,
  setProfileSuccess,
  clearProfileSuccess,
  setProfileError,
  clearProfileError,
  clearProfile,
} = profileSlice.actions;

export default profileSlice.reducer;
