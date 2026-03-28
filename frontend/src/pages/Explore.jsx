import React from "react";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { Search, Compass, Target, Zap, ChevronRight, BookOpen } from "lucide-react";

export default function Explore() {
    const topics = [
        { name: "Mathematics", icon: <Target />, color: "bg-blue-100 text-blue-600", border: "border-blue-200" },
        { name: "Computer Science", icon: <Zap />, color: "bg-purple-100 text-purple-600", border: "border-purple-200" },
        { name: "Physics & Eng.", icon: <Compass />, color: "bg-orange-100 text-orange-600", border: "border-orange-200" },
        { name: "Literature", icon: <BookOpen />, color: "bg-pink-100 text-pink-600", border: "border-pink-200" },
    ];

    return (
        <AnimatedBackground>
            <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-indigo-100/50 text-indigo-700 font-semibold text-sm mb-4 border border-indigo-200 backdrop-blur-sm">
                        Discover Content
                    </span>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-900 mb-6 drop-shadow-sm">
                        Explore the Universe of Knowledge
                    </h1>
                    
                    {/* Search Bar with Glass effect */}
                    <div className="relative max-w-2xl mx-auto mt-12 group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Search className="h-6 w-6 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                        </div>
                        <input 
                            type="text" 
                            className="block w-full pl-12 pr-4 py-5 bg-white/70 backdrop-blur-xl border border-white/60 rounded-full shadow-2xl text-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:bg-white/90 transition-all font-medium text-gray-900 placeholder-gray-500" 
                            placeholder="What do you want to learn today?" 
                        />
                        <button className="absolute inset-y-2 right-2 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-full shadow-lg transition-transform hover:-translate-y-0.5">
                            Search
                        </button>
                    </div>
                </div>

                <div className="mt-20">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Popular Subject Areas</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {topics.map((topic, i) => (
                            <div key={i} className={`group bg-white/50 backdrop-blur-md rounded-3xl p-6 border ${topic.border} hover:bg-white/80 transition-all duration-300 cursor-pointer text-center flex flex-col items-center justify-center min-h-[160px] shadow-lg hover:shadow-xl hover:-translate-y-1`}>
                                <div className={`w-14 h-14 rounded-2xl ${topic.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                                    {React.cloneElement(topic.icon, { className: "w-7 h-7" })}
                                </div>
                                <h3 className="font-bold text-gray-900 text-lg">{topic.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-24 text-center">
                    <button className="inline-flex flex-col items-center gap-2 group cursor-pointer text-gray-500 hover:text-indigo-600 transition-colors">
                        <span className="font-semibold tracking-wide uppercase text-sm">View All Categories</span>
                        <ChevronRight className="w-6 h-6 animate-bounce" />
                    </button>
                </div>
            </div>
        </AnimatedBackground>
    );
}
