import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { getCurrentUser } from "../api/auth.api";

import {
    setUser,
    setLoading,
    logout,
} from "../features/authSlice";

const AuthProvider = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const loadUser = async () => {
            dispatch(setLoading(true));

            try {
                const token = localStorage.getItem("accessToken");

                // User hasn't logged in yet
                if (!token) {
                    dispatch(setLoading(false));
                    return;
                }

                // Axios interceptor will refresh token automatically
                // if it has expired.
                const res = await getCurrentUser();

                dispatch(setUser(res.user));
            } catch (error) {
                console.error("Auth Error:", error);

                // Refresh token also failed
                localStorage.removeItem("accessToken");
                dispatch(logout());
            } finally {
                dispatch(setLoading(false));
            }
        };

        loadUser();
    }, [dispatch]);

    return children;
};

export default AuthProvider;