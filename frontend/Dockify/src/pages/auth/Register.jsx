import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import {
    successAlert,
    errorAlert,
    alreadyExistsAlert,
} from "../../utils/alert";
import {
    Leaf,
    Mail,
    Lock,
    Eye,
    EyeOff,
    Sprout,
    User,
    Phone,
} from "lucide-react";

import { registerUser } from "../../api/auth.api";

import {
    setLoading,
    setUser,
    setError,
} from "../../features/authSlice";

const Register = () => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const [showPassword, setShowPassword] =
        useState(false);

    const [formData, setFormData] = useState({

        username: "",

        email: "",

        phone: "",

        password: "",

        confirmPassword: "",

    });

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value,

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            formData.password !==
            formData.confirmPassword
        ) {


            dispatch(
                setError("Passwords do not match")
            );

            return;

        }

        dispatch(setLoading(true));

        try {

            const res = await registerUser({

                username: formData.username,

                email: formData.email,

                phone: formData.phone,

                password: formData.password,

            });

            localStorage.setItem(
                "accessToken",
                res.accessToken
            );

            dispatch(setUser(res.user));

            if (res.user.role === "admin") {
                navigate("/admin");
            } else if (
                res.user.role === "super-admin"
            ) {
                navigate("/super-admin");
            } else {
                await successAlert(
                    "Registration Successful",
                    "Your SmartFarm AI account has been created successfully."
                );
                navigate("/dashboard");
            }

        } catch (error) {

            const message =
                error.response?.data?.message ||
                "Registration Failed";

            dispatch(setError(message));

            if (
                message.toLowerCase().includes("already")
            ) {

                const result =
                    await alreadyExistsAlert();

                if (result.isConfirmed) {
                    navigate("/login");
                }

            } else {

                await errorAlert(
                    "Registration Failed",
                    message
                );

            }

        } finally {

            dispatch(setLoading(false));

        }

    };

    return (

        <div className="relative min-h-screen py-8 overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-100">

            {/* Background */}

            <div className="absolute -top-52 -left-44 h-96 w-96 rounded-full bg-green-300/30 blur-3xl"></div>

            <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-lime-300/30 blur-3xl"></div>

            {/* Floating Leaves */}

            <motion.div

                animate={{
                    y: [0, -20, 0],
                    rotate: [0, 8, 0],
                }}

                transition={{
                    repeat: Infinity,
                    duration: 6,
                }}

                className="absolute left-20 top-24 hidden lg:block"

            >

                <Leaf
                    size={60}
                    className="text-green-300"
                />

            </motion.div>

            <motion.div

                animate={{
                    y: [0, 20, 0],
                    rotate: [0, -10, 0],
                }}

                transition={{
                    repeat: Infinity,
                    duration: 7,
                }}

                className="absolute right-32 bottom-20 hidden lg:block"

            >

                <Leaf
                    size={70}
                    className="text-green-200"
                />

            </motion.div>

            <div className="container mx-auto flex min-h-screen items-center justify-center px-5">

                <motion.div

                    initial={{
                        opacity: 0,
                        y: 40,
                    }}

                    animate={{
                        opacity: 1,
                        y: 0,
                    }}

                    transition={{
                        duration: .7,
                    }}

                    className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2"

                >

                    {/* LEFT SIDE */}

                    <div className="relative hidden overflow-hidden bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 p-12 text-white lg:flex flex-col justify-between">

                        <div>

                            <div className="flex items-center gap-3">

                                <div className="rounded-2xl bg-white/20 p-3 backdrop-blur">

                                    <Sprout size={30} />

                                </div>

                                <div>

                                    <h2 className="text-3xl font-bold">

                                        SmartFarm AI

                                    </h2>

                                    <p className="text-green-100">

                                        Intelligent Agriculture

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="my-10">

                            <motion.img

                                src="/farmer-illustration.svg"

                                animate={{
                                    y: [0, -12, 0],
                                }}

                                transition={{
                                    repeat: Infinity,
                                    duration: 4,
                                }}

                                className="mx-auto w-[90%]"

                            />

                        </div>

                        <div>

                            <h1 className="text-5xl font-bold leading-tight">

                                Join The Future,
                                <br />
                                Start Farming Smart.

                            </h1>

                            <p className="mt-6 text-lg text-green-100 leading-8">

                                Create your SmartFarm AI account and unlock AI-powered crop monitoring, weather insights, disease detection, and market intelligence.

                            </p>

                        </div>

                    </div>
                    {/* RIGHT SIDE */}

                    <div className="flex items-center justify-center p-8 md:p-14">

                        <div className="w-full max-w-md">

                            {/* Mobile Logo */}

                            <div className="mb-10 lg:hidden flex justify-center">

                                <div className="rounded-full bg-green-600 p-4 shadow-lg">

                                    <Sprout
                                        size={36}
                                        className="text-white"
                                    />

                                </div>

                            </div>

                            <h1 className="text-4xl font-bold text-gray-800">

                                Create Account 🌱

                            </h1>

                            <p className="mt-3 text-gray-500">

                                Join SmartFarm AI and start your smart farming journey.

                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-7 space-y-5"
                            >

                                {/* Username */}

                                <div className="relative group">

                                    <User
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                    />

                                    <input
                                        type="text"
                                        name="username"
                                        required
                                        placeholder="Full Name"
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        py-4
                                        pl-12
                                        pr-4
                                        outline-none
                                        transition-all
                                        duration-300
                                        focus:border-green-500
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-green-100
                                        group-hover:border-green-300
                                        "
                                    />

                                </div>

                                {/* Email */}

                                <div className="relative group">

                                    <Mail
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                    />

                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        py-4
                                        pl-12
                                        pr-4
                                        outline-none
                                        transition-all
                                        duration-300
                                        focus:border-green-500
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-green-100
                                        group-hover:border-green-300
                                        "
                                    />

                                </div>

                                {/* Phone */}

                                <div className="relative group">

                                    <Phone
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                    />

                                    <input
                                        type="text"
                                        name="phone"
                                        required
                                        placeholder="Phone Number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        py-4
                                        pl-12
                                        pr-4
                                        outline-none
                                        transition-all
                                        duration-300
                                        focus:border-green-500
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-green-100
                                        group-hover:border-green-300
                                        "
                                    />

                                </div>

                                {/* Password */}

                                <div className="relative group">

                                    <Lock
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        required
                                        placeholder="Password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        py-4
                                        pl-12
                                        pr-12
                                        outline-none
                                        transition-all
                                        duration-300
                                        focus:border-green-500
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-green-100
                                        group-hover:border-green-300
                                        "
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={20} />
                                        ) : (
                                            <Eye size={20} />
                                        )}
                                    </button>

                                </div>

                                {/* Confirm Password */}

                                <div className="relative group">

                                    <Lock
                                        size={20}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600"
                                    />

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="confirmPassword"
                                        required
                                        placeholder="Confirm Password"
                                        value={
                                            formData.confirmPassword
                                        }
                                        onChange={handleChange}
                                        className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        py-4
                                        pl-12
                                        pr-12
                                        outline-none
                                        transition-all
                                        duration-300
                                        focus:border-green-500
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-green-100
                                        group-hover:border-green-300
                                        "
                                    />

                                </div>
                                {/* Register Button */}

                                <motion.button
                                    whileHover={{
                                        scale: 1.02,
                                    }}
                                    whileTap={{
                                        scale: .98,
                                    }}
                                    type="submit"
                                    className="
                                    w-full
                                    rounded-2xl cursor-pointer active:scale-95
                                    bg-gradient-to-r
                                    from-green-600
                                    via-emerald-500
                                    to-green-600
                                    py-4
                                    font-semibold
                                    text-white
                                    shadow-xl
                                    transition
                                    hover:shadow-green-300/50
                                    "
                                >
                                    Create Account
                                </motion.button>

                                {/* Divider */}

                                <div className="relative my-8">

                                    <div className="absolute inset-0 flex items-center">

                                        <div className="w-full border-t border-gray-200"></div>

                                    </div>

                                    <div className="relative flex justify-center">

                                        <span className="bg-white px-4 text-sm text-gray-400">

                                            Already have an account?

                                        </span>

                                    </div>

                                </div>

                                {/* Login Button */}

                                <Link to="/login">

                                    <motion.button
                                        whileHover={{
                                            scale: 1.02,
                                        }}
                                        whileTap={{
                                            scale: .98,
                                        }}
                                        type="button"
                                        className="
                                        w-full
                                        rounded-2xl 
                                        border cursor-pointer
                                        hover:scale-105 active:scale-95 
                                        border-green-200
                                        bg-green-50
                                        py-4
                                        font-semibold
                                        text-green-700
                                        transition
                                        hover:bg-green-100
                                        "
                                    >
                                        Login
                                    </motion.button>

                                </Link>

                            </form>

                            <p className="mt-10 text-center text-sm text-gray-400">

                                © {new Date().getFullYear()} FarmQ AI

                                <br />

                                AI Powered Agriculture Management

                            </p>

                        </div>

                    </div>

                </motion.div>

            </div>

        </div>

    );

};

export default Register;