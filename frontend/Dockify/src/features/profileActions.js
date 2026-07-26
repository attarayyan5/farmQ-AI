import { createAsyncThunk } from "@reduxjs/toolkit";

import { setProfileLoading, setProfile, setProfileError } from "./profileSlice";

import {
    profile,
    updateProfile as updateProfileAPI,
} from "../api/auth.api";
// ======================================================
// Load Logged In User Profile
// ======================================================

export const loadProfile = createAsyncThunk(
  "profile/loadProfile",
  async (_, thunkAPI) => {
    const { dispatch } = thunkAPI;

    try {
      dispatch(setProfileLoading(true));

      const response = await profile();

      dispatch(
        setProfile({
          user: response.user,
          farmName: response.farmName,
        }),
      );

      return response;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to load profile.";

      dispatch(setProfileError(message));

      return thunkAPI.rejectWithValue(message);
    } finally {
      dispatch(setProfileLoading(false));
    }
  },
);
export const updateProfile = createAsyncThunk(
    "profile/updateProfile",

    async (userData, thunkAPI) => {
        const { dispatch } = thunkAPI;

        try {
            dispatch(setProfileLoading(true));

            const response =
                await updateProfileAPI(userData);

            dispatch(
                setProfile({
                    user: response.user,
                    farmName: response.farmName,
                })
            );

            return response;

        } catch (error) {

            const message =
                error?.response?.data?.message ||
                error.message;

            dispatch(setProfileError(message));

            return thunkAPI.rejectWithValue(message);

        } finally {

            dispatch(setProfileLoading(false));

        }
    }
);
