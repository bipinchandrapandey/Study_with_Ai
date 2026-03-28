import React from "react";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { Users, Monitor, ShieldCheck } from "lucide-react";

export default function Hiring() {
    return (
        <AnimatedBackground>
            <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-emerald-100/50 text-emerald-700 font-semibold text-sm mb-4 border border-emerald-200 backdrop-blur-sm">
                        For Employers & Partners
                    </span>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-emerald-800 to-teal-900 mb-6 drop-shadow-sm">
                        Hire Top Talent
                    </h1>
                    <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
                        Partner with Study_With_AI to discover, train, and hire the brightest minds directly from our learning ecosystem.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    <div className="bg-white/50 backdrop-blur-xl border border-white/40 shadow-2xl p-8 md:p-12 rounded-[2.5rem]">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Partner With Us?</h2>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="p-2 bg-emerald-100 rounded-xl text-emerald-600 mt-1">
                                    <Users className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900">Vetted Candidates</h4>
                                    <p className="text-gray-600 mt-1">Access candidates whose skills are proven through our rigorous AI-driven testing platform.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="p-2 bg-blue-100 rounded-xl text-blue-600 mt-1">
                                    <Monitor className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900">Custom Training Programs</h4>
                                    <p className="text-gray-600 mt-1">We can tailor study paths to prepare students specifically for your technical stack.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="p-2 bg-purple-100 rounded-xl text-purple-600 mt-1">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-gray-900">Verified Analytics</h4>
                                    <p className="text-gray-600 mt-1">View detailed performance metrics and learning curves before you even interview them.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-600 to-teal-800 rounded-[2.5rem] p-8 md:p-12 shadow-2xl text-white transform hover:scale-[1.02] transition-transform duration-500">
                        <h2 className="text-3xl font-bold mb-4">Start Hiring Today</h2>
                        <p className="text-teal-100 mb-8 text-lg">
                            Get early access to our talent pool. Fill out the form below and our partnerships team will reach out.
                        </p>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <input type="text" placeholder="Company Name" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-colors" />
                            </div>
                            <div>
                                <input type="email" placeholder="Work Email" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-colors" />
                            </div>
                            <div>
                                <textarea placeholder="How can we help?" rows="4" className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 outline-none focus:bg-white/20 transition-colors resize-none"></textarea>
                            </div>
                            <button className="w-full py-4 rounded-xl bg-white text-emerald-800 font-bold text-lg hover:shadow-lg hover:-translate-y-1 transition-all">
                                Request Partnership Access
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AnimatedBackground>
    );
}
