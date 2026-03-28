import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSession, signOut } from "../../lib/auth-client";
import { LogOut, LayoutDashboard, Loader2, ChevronDown, User, Settings } from "lucide-react";
import Dropdown, { DropdownItem } from "../common/Dropdown";

const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:9008";

export default function Header() {
    const { data: session, isPending } = useSession();
    const navigate = useNavigate();

    // Debug session data
    React.useEffect(() => {
        if (session) {
            console.log("Header session data:", session);
            console.log("Header session.user.image:", session.user?.image);
        }
    }, [session]);

    const handleLogout = async () => {
        await signOut();
        navigate("/login");
    };

    const navItems = [
        { label: "Careers", href: "/careers" },
        { label: "Hiring", href: "/hiring" },
        { label: "Blog", href: "/blog" },
        { label: "Explore", href: "/explore" },
        { label: "Features", href: "/features" },
    ];

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/80">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-4 sm:gap-8">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-sm">
                                <span className="text-white font-bold text-lg">S</span>
                            </div>
                            <span className="font-bold text-xl text-gray-900 tracking-tight hover:text-blue-600 transition-colors">Study_With_ai</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-6">
                            {navItems.map((item) => (
                                <Link
                                    key={item.label}
                                    to={item.href}
                                    className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors px-2 py-1 relative group"
                                >
                                    {item.label}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></span>
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <nav className="flex items-center gap-2 sm:gap-4">
                        {isPending ? (
                            <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
                        ) : session ? (
                            <div className="flex items-center gap-4">
                                <Link to="/mocktest" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors flex items-center gap-1">
                                    <LayoutDashboard className="w-4 h-4" />
                                    MockTest
                                </Link>
                                <div className="h-6 w-px bg-gray-200"></div>
                                <Dropdown
                                    trigger={
                                        <div className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 rounded-full sm:rounded-lg px-1 sm:px-2 py-1 transition-colors group">
                                            {session.user.image && session.user.image.trim() !== '' ? (
                                                (() => {
                                                    const imageUrl = session.user.image.startsWith('http')
                                                        ? session.user.image
                                                        : `${API_BASE}${session.user.image}`;
                                                    // Add cache busting parameter
                                                    const cacheBustedUrl = `${imageUrl}${imageUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;
                                                    return (
                                                        <img
                                                            src={cacheBustedUrl}
                                                            alt={session.user.name}
                                                            className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm group-hover:border-gray-100 transition-colors"
                                                            onError={(e) => {
                                                                console.error('Failed to load profile image:', cacheBustedUrl);
                                                                e.target.style.display = 'none';
                                                            }}
                                                            onLoad={() => console.log('Profile image loaded successfully:', cacheBustedUrl)}
                                                        />
                                                    );
                                                })()
                                            ) : (
                                                <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow-sm">
                                                    {session.user.name?.charAt(0).toUpperCase() || 'U'}
                                                </div>
                                            )}
                                            <div className="hidden sm:flex sm:items-center gap-1">
                                                <span className="text-sm font-medium text-gray-900">
                                                    {session.user.name}
                                                </span>
                                                <ChevronDown className="w-4 h-4 text-gray-500 group-hover:text-gray-700 transition-colors" />
                                            </div>
                                        </div>
                                    }
                                    align="right"
                                >
                                    <DropdownItem icon={User} onClick={() => navigate("/profile")}>
                                        Profile
                                    </DropdownItem>
                                    <DropdownItem icon={Settings} onClick={() => navigate("/profile")}>
                                        Edit Profile
                                    </DropdownItem>
                                    <div className="border-t border-gray-100 my-1"></div>
                                    <DropdownItem
                                        icon={LogOut}
                                        onClick={handleLogout}
                                        danger
                                    >
                                        Logout
                                    </DropdownItem>
                                </Dropdown>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 sm:gap-3">
                                <Link
                                    to="/login"
                                    className="text-xs sm:text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors px-2 sm:px-3 py-2"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    to="/signup"
                                    className="text-xs sm:text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg shadow-sm transition-all hover:shadow hover:-translate-y-0.5"
                                >
                                    Start
                                </Link>
                            </div>
                        )}
                    </nav>
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden border-t border-gray-100 mt-2 pt-3 pb-2">
                    <div className="flex items-center justify-between overflow-x-auto scrollbar-hide">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className="text-xs font-medium text-gray-700 hover:text-blue-600 whitespace-nowrap px-3 py-1"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </header>
    );
}
