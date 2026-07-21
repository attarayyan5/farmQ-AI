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
        const checkAuth = async () => {
            const token = localStorage.getItem("accessToken");

            // No access token
            if (!token) {
                dispatch(setLoading(false));
                return;
            }

            dispatch(setLoading(true));

            try {
                const res = await getCurrentUser();

                console.log("CUrrent User", res);

                dispatch(setUser(res.user));
            } catch (error) {
                console.error(error);

                localStorage.removeItem("accessToken");

                dispatch(logout());
            } finally {
                dispatch(setLoading(false));
            }
        };

        checkAuth();
    }, [dispatch]);

    return <>{children}</>;
};

export default AuthProvider;