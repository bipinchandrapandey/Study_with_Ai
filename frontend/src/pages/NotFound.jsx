import React from "react";
import { Link } from "react-router-dom";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { Home } from "lucide-react";

export default function NotFound() {
    return (
        <AnimatedBackground>
            <div className="flex flex-col items-center justify-center flex-grow py-24 px-4 text-center z-10 relative">
                <div className="relative mb-8">
                    <h1 className="text-9xl md:text-[12rem] font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-900 drop-shadow-xl animate-pulse">
                        404
                    </h1>
                    <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full -z-10 mix-blend-overlay"></div>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 drop-shadow-sm">
                    Page Not Found
                </h2>
                
                <p className="text-xl text-gray-700 max-w-lg mx-auto mb-10 leading-relaxed bg-white/40 p-4 rounded-2xl backdrop-blur-md shadow-inner border border-white/60">
                    The intelligence you're looking for seems to have wandered off our knowledge base. Let's get you back on track.
                </p>
                
                <Link to="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                    <Home className="w-5 h-5" /> Return to Dashboard
                </Link>
            </div>
        </AnimatedBackground>
    );
}
