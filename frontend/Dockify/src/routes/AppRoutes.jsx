import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/Dashboard";
import Admin from "../pages/Admin";
// import NotFound from "../pages/NotFound";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

import Navbar from "../components/Navbar";

import React from "react";
import MyFarm from "../pages/farm/MyFarm";
import EditFarm from "../pages/farm/EditFarm";
import Profile from "../pages/Profile";
import Footer from "../components/common/Footer";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Navbar />
            <Dashboard />
            <Footer />
          </ProtectedRoute>
        }
      />
      <Route
        path="/myFarm"
        element={
          <ProtectedRoute>
            <Navbar />
            <MyFarm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/editFarm"
        element={
          <ProtectedRoute>
            <Navbar />
            <EditFarm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Navbar />
            <Profile />
            <Footer />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Navbar />
            <Admin />
          </AdminRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
