import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logoutUser } from "../api/auth.api";
import { logout } from "../features/authSlice";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Don't show navbar if user is not logged in
    if (!isAuthenticated || !user) {
        return null;
    }

    const handleLogout = async () => {
        try {
            await logoutUser();

            localStorage.removeItem("accessToken");

            dispatch(logout());

            navigate("/login");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <nav className="bg-green-700 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    className="text-2xl font-bold"
                >
                    🌾 AgriIQ
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6">

                    {/* Farmer */}
                    {user.role === "farmer" && (
                        <>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/myFarm">My Farm</Link>
                            <Link to="/disease">Disease Detection</Link>
                            <Link to="/weather">Weather</Link>
                            <Link to="/market">Market Prices</Link>
                            <Link to="/chatbot">AI Assistant</Link>
                        </>
                    )}

                    {/* Admin */}
                    {user.role === "admin" && (
                        <>
                            <Link to="/admin">
                                Dashboard
                            </Link>

                            <Link to="/farmers">
                                Farmers
                            </Link>

                            <Link to="/analytics">
                                Analytics
                            </Link>

                            <Link to="/requests">
                                Requests
                            </Link>
                        </>
                    )}

                    {/* Super Admin */}
                    {user.role === "super-admin" && (
                        <>
                            <Link to="/super-admin">
                                Dashboard
                            </Link>

                            <Link to="/admins">
                                Admins
                            </Link>

                            <Link to="/users">
                                Users
                            </Link>

                            <Link to="/settings">
                                Settings
                            </Link>
                        </>
                    )}

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>

                {/* Mobile Button */}
                <button
                    onClick={() =>
                        setMenuOpen(!menuOpen)
                    }
                    className="md:hidden text-3xl"
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}

            {menuOpen && (
                <div className="md:hidden bg-green-800 flex flex-col px-5 pb-5 gap-3">

                    {user.role === "farmer" && (
                        <>
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/farm">My Farm</Link>
                            <Link to="/disease">Disease Detection</Link>
                            <Link to="/weather">Weather</Link>
                            <Link to="/market">Market Prices</Link>
                            <Link to="/chatbot">AI Assistant</Link>
                        </>
                    )}

                    {user.role === "admin" && (
                        <>
                            <Link to="/admin">Dashboard</Link>
                            <Link to="/farmers">Farmers</Link>
                            <Link to="/analytics">Analytics</Link>
                            <Link to="/requests">Requests</Link>
                        </>
                    )}

                    {user.role === "super-admin" && (
                        <>
                            <Link to="/super-admin">Dashboard</Link>
                            <Link to="/admins">Admins</Link>
                            <Link to="/users">Users</Link>
                            <Link to="/settings">Settings</Link>
                        </>
                    )}

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 rounded py-2"
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;