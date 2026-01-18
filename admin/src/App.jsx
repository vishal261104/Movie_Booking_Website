import React from "react";
import Home from "./pages/Home/Home";
import ListMovies from "./pages/ListMovies/ListMovies";
import AdminLogin from "./components/AdminLogin/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard";
import BookingsPage from "./pages/BookingsPage/BookingsPage";

export default function App() {
  return (
      <Routes>
        <Route path="/login" element={<AdminLogin />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/listmovies" element={<ProtectedRoute><ListMovies /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
      </Routes>
  );
}
