import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/authSlice";
import farmReducer from "../features/farmSlice";
import profileReducer from "../features/profileSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    farm: farmReducer,
    profile: profileReducer,
  },
});
