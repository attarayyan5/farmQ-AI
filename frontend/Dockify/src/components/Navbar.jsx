import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  LogOut,
  Sprout,
  LayoutDashboard,
  CloudSun,
  Bot,
  Leaf,
  Wheat,
  Users,
  ShieldCheck,
  Settings,
  BarChart3,
  User
} from "lucide-react";

import { logoutUser } from "../api/auth.api";
import { logout } from "../features/authSlice";

const MENU_CONFIG = {
  farmer: [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/myFarm", label: "My Farm", icon: Leaf },
    { path: "/disease", label: "Disease Detection", icon: Wheat },
    { path: "/weather", label: "Weather", icon: CloudSun },
    { path: "/market", label: "Market Prices", icon: BarChart3 },
    { path: "/chatbot", label: "AI Assistant", icon: Bot },
  ],
  admin: [
    { path: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { path: "/farmers", label: "Farmers", icon: Users },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/requests", label: "Requests", icon: ShieldCheck },
  ],
  "super-admin": [
    { path: "/super-admin", label: "Dashboard", icon: LayoutDashboard },
    { path: "/admins", label: "Admins", icon: Users },
    { path: "/users", label: "Users", icon: Users },
    { path: "/settings", label: "Settings", icon: Settings },
  ],
};

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (!isAuthenticated || !user) return null;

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

  const getRoleColors = (role) => {
    switch (role) {
      case "farmer":
        return "bg-green-100 text-green-700 border-green-200";
      case "admin":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "super-admin":
        return "bg-purple-100 text-purple-700 border-purple-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const userMenuItems = MENU_CONFIG[user.role] || [];

  const sidebarVariants = {
    hidden: { x: "-100%" },
    visible: { 
      x: 0, 
      transition: { type: "spring", stiffness: 300, damping: 30 } 
    },
    exit: { 
      x: "-100%", 
      transition: { duration: 0.3 } 
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const menuContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 }
    }
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const profileCardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { delay: 0.3 } 
    }
  };

  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 h-[70px]  bg-white border-b border-gray-200 shadow-sm z-40 flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <Menu size={24} />
          </button>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center shadow-md">
              <Sprout className="text-white" size={22} />
            </div>
            <div className="hidden sm:block leading-tight">
              <h1 className="font-bold text-lg text-gray-900 tracking-tight">
                Dockyfy AI
              </h1>
              <p className="text-[11px] text-gray-500 font-medium">
                Smart Agriculture Platform
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-sm text-gray-800">
              {user.username}
            </p>
            <div className="flex justify-end mt-0.5">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getRoleColors(user.role)}`}>
                {user.role}
              </span>
            </div>
          </div>
          <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden shadow-sm">
            <User className="text-gray-400" size={20} />
          </div>
        </div>
      </header>

      {/* Sidebar & Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              variants={backdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
            />

            {/* Sidebar */}
            <motion.aside
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-0 left-0 h-screen w-[300px] bg-gradient-to-b from-green-700 to-emerald-900 shadow-2xl z-50 flex flex-col overflow-hidden text-green-50"
            >
              {/* Sidebar Header */}
              <div className="h-[70px] px-6 flex items-center justify-between border-b border-white/10 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Sprout className="text-white" size={20} />
                  </div>
                  <span className="font-bold text-lg tracking-tight text-white">Dockyfy AI</span>
                </div>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1.5 rounded-lg text-green-200 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Sidebar Menu */}
              <motion.nav 
                variants={menuContainerVariants}
                initial="hidden"
                animate="visible"
                className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar"
              >
                {userMenuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={item.path} variants={menuItemVariants}>
                      <NavLink
                        to={item.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                            isActive
                              ? "bg-white/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                              : "text-green-100 hover:bg-white/10 hover:text-white"
                          }`
                        }
                      >
                        <Icon size={20} className="shrink-0 group-hover:scale-110 transition-transform duration-200" />
                        <span className="font-medium text-sm">{item.label}</span>
                      </NavLink>
                    </motion.div>
                  );
                })}
              </motion.nav>

              {/* Sidebar Bottom Section */}
              <motion.div 
                variants={profileCardVariants}
                initial="hidden"
                animate="visible"
                className="p-4 border-t border-white/10 shrink-0 bg-black/10 backdrop-blur-md"
              >
                <div className="space-y-1 mb-4">
                  <NavLink
                    to="/profile"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-green-100 hover:bg-white/10 hover:text-white transition-all text-sm font-medium"
                  >
                    <User size={18} />
                    Profile
                  </NavLink>
                  <NavLink
                    to="/settings"
                    onClick={() => setIsSidebarOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-green-100 hover:bg-white/10 hover:text-white transition-all text-sm font-medium"
                  >
                    <Settings size={18} />
                    Settings
                  </NavLink>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/90 hover:bg-red-500 text-white transition-all shadow-lg shadow-red-900/20 text-sm font-semibold group"
                >
                  <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
                  Logout
                </button>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;