import React from "react";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { BrainCircuit, Sparkles, Layers, RefreshCcw } from "lucide-react";

export default function Features() {
    const features = [
        {
            icon: <BrainCircuit className="w-8 h-8" />,
            title: "Adaptive AI Logic",
            desc: "Our engine scales the difficulty of your tests automatically based on your previous answers, preventing frustration.",
            color: "from-blue-500 to-cyan-500",
            shadow: "shadow-blue-500/20"
        },
        {
            icon: <RefreshCcw className="w-8 h-8" />,
            title: "Spaced Repetition",
            desc: "Smart flashcards that know exactly when you're about to forget a concept, prompting you to review it.",
            color: "from-purple-500 to-pink-500",
            shadow: "shadow-purple-500/20"
        },
        {
            icon: <Layers className="w-8 h-8" />,
            title: "Multi-modal Inputs",
            desc: "Upload PDFs, paste wiki links, or type your notes. The AI parses the context flawlessly.",
            color: "from-orange-500 to-rose-500",
            shadow: "shadow-orange-500/20"
        },
        {
            icon: <Sparkles className="w-8 h-8" />,
            title: "Explain Like I'm 5",
            desc: "If you get a question wrong, the AI mentor breaks down the logic so simply that anyone could understand it.",
            color: "from-emerald-500 to-teal-500",
            shadow: "shadow-emerald-500/20"
        }
    ];

    return (
        <AnimatedBackground>
            <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
                    <span className="inline-block py-1 px-3 rounded-full bg-cyan-100/50 text-cyan-700 font-semibold text-sm mb-4 border border-cyan-200 backdrop-blur-sm">
                        Platform Capabilities
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 mb-6 drop-shadow-sm leading-tight">
                        Power Your Mind <br/> with AI
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed">
                        Study_With_AI doesn't just generate questions. It understands how you learn and builds a neural map of your knowledge gaps.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    {features.map((feature, i) => (
                        <div key={i} className="group relative bg-white/40 backdrop-blur-xl border border-white/60 p-8 lg:p-12 rounded-[2rem] shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                            {/* Animated Glare Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/50 to-white/0 opacity-0 group-hover:opacity-100 group-hover:animate-glare pointer-events-none transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                            
                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} text-white flex items-center justify-center shadow-lg ${feature.shadow} mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                {feature.icon}
                            </div>
                            
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                            <p className="text-lg text-gray-600 leading-relaxed">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedBackground>
    );
}
