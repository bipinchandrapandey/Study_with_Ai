import React from "react";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { Briefcase, ArrowRight, Star, Heart } from "lucide-react";

export default function Careers() {
    return (
        <AnimatedBackground>
            <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-blue-100/50 text-blue-700 font-semibold text-sm mb-4 border border-blue-200 backdrop-blur-sm">
                        Join Our Team
                    </span>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-900 mb-6 drop-shadow-sm">
                        Build the Future of Education
                    </h1>
                    <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                        We're on a mission to democratize learning through artificial intelligence. Help us empower millions of students worldwide.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Job Card 1 */}
                    <div className="group relative bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl shadow-blue-900/5 p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Senior Frontend Engineer</h3>
                        <p className="text-gray-600 mb-4 h-12">Build magical, performant interfaces using React and modern CSS.</p>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">Remote</span>
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">Full-time</span>
                        </div>
                        <button className="flex items-center gap-2 text-blue-600 font-semibold group-hover:text-purple-600 transition-colors">
                            Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Job Card 2 */}
                    <div className="group relative bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl shadow-blue-900/5 p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                            <Star className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">AI Research Scientist</h3>
                        <p className="text-gray-600 mb-4 h-12">Push the boundaries of LLMs in educational contexts.</p>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">San Francisco</span>
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">Full-time</span>
                        </div>
                        <button className="flex items-center gap-2 text-purple-600 font-semibold group-hover:text-blue-600 transition-colors">
                            Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                    
                    {/* Job Card 3 */}
                    <div className="group relative bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl shadow-blue-900/5 p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/5 opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                        <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                            <Heart className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Product Designer</h3>
                        <p className="text-gray-600 mb-4 h-12">Design delightful, gamified experiences for young learners.</p>
                        <div className="flex items-center gap-3 text-sm text-gray-500 mb-6">
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">New York</span>
                            <span className="bg-gray-100/80 px-3 py-1 rounded-full">Full-time</span>
                        </div>
                        <button className="flex items-center gap-2 text-pink-600 font-semibold group-hover:text-rose-600 transition-colors">
                            Apply Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </AnimatedBackground>
    );
}
