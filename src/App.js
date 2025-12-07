// src/App.js
import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Schedule from "./pages/Schedule";
import Pricing from "./pages/Pricing";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";
import JoinNow from "./pages/JoinNow";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import PrivateRoute from "./components/PrivateRoute";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import HomeDashboard from "./pages/dashboard/HomeDashboard";
import ContactDashboard from "./pages/dashboard/ContactDashboard";
import JoinNowDashboard from "./pages/dashboard/JoinNowDashboard";
import ScheduleDashboard from "./pages/dashboard/ScheduleDashboard";
import PricingDashboard from "./pages/dashboard/PricingDashboard";
import GalleryDashboard from "./pages/dashboard/GalleryDashboard";
import TestimonialsDashboard from "./pages/dashboard/TestimonialsDashboard";

function App() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");

  return (
    <>
      {/* Show Navbar only if NOT in dashboard */}
      {!isDashboard && <Navbar />}

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/joinnow" element={<JoinNow />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected dashboard routes */}
        <Route
          path="/dashboard/*"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<HomeDashboard />} />
          <Route path="contacts" element={<ContactDashboard />} />
          <Route path="joins" element={<JoinNowDashboard />} />
          <Route path="schedule" element={<ScheduleDashboard />} />
          <Route path="pricing" element={<PricingDashboard />} />
          <Route path="gallery" element={<GalleryDashboard />} />
          <Route path="testimonials" element={<TestimonialsDashboard />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Show Footer only if NOT in dashboard */}
      {!isDashboard && <Footer />}
    </>
  );
}

export default App;















