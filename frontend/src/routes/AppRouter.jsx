import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Home from "../pages/Home";
import MockTestGenerator from "../pages/MockTestGenerator";
import MockTestPage from "../pages/MockTestPage";
import ResultAnalysis from "../pages/ResultAnalysis";
import Profile from "../pages/Profile";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import Careers from "../pages/Careers";
import Hiring from "../pages/Hiring";
import Blog from "../pages/Blog";
import Explore from "../pages/Explore";
import Features from "../pages/Features";
import NotFound from "../pages/NotFound";
import { useSession } from "../lib/auth-client";
import { Loader2 } from "lucide-react";

const ProtectedRoute = () => {
    const { data: session, isPending, error: _error } = useSession();

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
            </div>
        );
    }

    if (!session) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

const GuestRoute = () => {
    const { data: session, isPending, error: _error } = useSession();

    if (isPending) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
            </div>
        );
    }

    if (session) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />

            {/* Guest Routes - only accessible when not logged in */}
            <Route element={<GuestRoute />}>
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
            </Route>
            
            {/* Public Informational Routes */}
            <Route path="/careers" element={<Careers />} />
            <Route path="/hiring" element={<Hiring />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/features" element={<Features />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
                <Route path="/mocktest" element={<MockTestGenerator />} />
                <Route path="/mocktestpage" element={<MockTestPage />} />
                <Route path="/analysis" element={<ResultAnalysis />} />
                <Route path="/profile" element={<Profile />} />
            </Route>

            {/* Catch-all Not Found Route */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
