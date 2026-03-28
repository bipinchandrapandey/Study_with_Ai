import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock, BarChart2, Sparkles, Zap, Target } from "lucide-react";
import AnimatedBackground from "../components/common/AnimatedBackground";

function Home() {
    return (
        <AnimatedBackground className="flex flex-col gap-20 py-8 md:py-16">
            {/* Hero Section */}
            <section className="relative text-center px-4 max-w-6xl mx-auto">
                <div className="space-y-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 font-medium text-sm mb-4">
                        <Sparkles className="w-4 h-4" />
                        The #1 AI study tool
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
                        Learn Faster...
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                            Like, a Lot Faster
                        </span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Study_ With_AI is the #1 AI study tool that helps you ace your exams & crush your homework 10x faster.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
                        <Link
                            to="/signup"
                            className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-semibold rounded-2xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 gap-3"
                        >
                            <Zap className="w-6 h-6" />
                            Start Learning Faster
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            to="/mocktest"
                            className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-lg font-semibold rounded-2xl text-gray-800 bg-white hover:bg-gray-50 hover:text-blue-700 shadow-lg hover:shadow-xl transition-all gap-3"
                        >
                            <Target className="w-6 h-6" />
                            Try Demo
                        </Link>
                    </div>

                    <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                        <StatCard number="10x" label="Faster Learning" />
                        <StatCard number="95%" label="Exam Success" />
                        <StatCard number="50k+" label="Students" />
                        <StatCard number="4.9" label="Rating" />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Study_ With_AI?</h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Our AI-powered platform adapts to your learning style and optimizes your study sessions.
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<BookOpen className="w-10 h-10 text-blue-600" />}
                        title="Personalized Learning"
                        description="AI creates custom study plans tailored to your strengths, weaknesses, and goals."
                        gradient="from-blue-50 to-cyan-50"
                    />
                    <FeatureCard
                        icon={<Clock className="w-10 h-10 text-purple-600" />}
                        title="Smart Time Management"
                        description="Optimize your study schedule with intelligent reminders and focus sessions."
                        gradient="from-purple-50 to-pink-50"
                    />
                    <FeatureCard
                        icon={<BarChart2 className="w-10 h-10 text-green-600" />}
                        title="Progress Analytics"
                        description="Track your improvement with detailed insights and predictive performance metrics."
                        gradient="from-green-50 to-emerald-50"
                    />
                </div>
            </section>
        </AnimatedBackground>
    );
}

function FeatureCard({ icon, title, description, gradient }) {
    return (
        <div className={`bg-gradient-to-br ${gradient} p-8 rounded-3xl shadow-lg border border-white/50 hover:shadow-2xl transition-all hover:-translate-y-2`}>
            <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-md">
                {icon}
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
            <p className="text-gray-600 leading-relaxed">
                {description}
            </p>
        </div>
    );
}

function StatCard({ number, label }) {
    return (
        <div className="text-center p-4">
            <div className="text-3xl md:text-4xl font-bold text-gray-900">{number}</div>
            <div className="text-sm text-gray-500 mt-2">{label}</div>
        </div>
    );
}

export default Home;
