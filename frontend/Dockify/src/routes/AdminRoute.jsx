import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminRoute = ({ children }) => {
    const { user, loading } = useSelector(
        (state) => state.auth
    );

    if (loading) {
        return <h1>Loading...</h1>;
    }

    console.log("User:", user);
    console.log("Role:", user?.role);

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (
        user.role !== "admin" &&
        user.role !== "super-admin"
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default AdminRoute;