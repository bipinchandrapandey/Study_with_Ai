import React from "react";
import AnimatedBackground from "../components/common/AnimatedBackground";
import { ArrowRight, Clock, BookOpen } from "lucide-react";

export default function Blog() {
    const posts = [
        {
            title: "How AI is Revolutionizing Personalized Learning",
            excerpt: "Discover how large language models are creating custom curricula for students in real-time, adapting to their specific weaknesses.",
            image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            date: "Mar 24, 2026",
            readTime: "5 min read",
            category: "Artificial Intelligence"
        },
        {
            title: "The Science of Active Recall",
            excerpt: "Why generating answers is fundamentally more effective than rereading notes, and how to implement it into your daily routine.",
            image: "https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            date: "Mar 20, 2026",
            readTime: "8 min read",
            category: "Study Methods"
        },
        {
            title: "Conquering Exam Anxiety",
            excerpt: "Evidenced-based techniques to stay calm under pressure and ensure your mind doesn't go blank when it matters most.",
            image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            date: "Mar 15, 2026",
            readTime: "6 min read",
            category: "Mental Health"
        }
    ];

    return (
        <AnimatedBackground>
            <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-2xl">
                        <span className="inline-block py-1 px-3 rounded-full bg-orange-100/50 text-orange-700 font-semibold text-sm mb-4 border border-orange-200 backdrop-blur-sm">
                            Our Blog
                        </span>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-orange-800 to-rose-900 drop-shadow-sm mb-4">
                            Latest Insights
                        </h1>
                        <p className="text-xl text-gray-700 leading-relaxed">
                            News, study tips, and resources to help you learn faster and remember more.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, idx) => (
                        <div key={idx} className="group bg-white/60 backdrop-blur-xl border border-white/40 shadow-xl shadow-orange-900/5 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 flex flex-col">
                            <div className="h-56 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 z-20">
                                    <span className="bg-white/90 backdrop-blur text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                        {post.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-4 text-xs font-medium text-gray-500 mb-4">
                                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.date}</span>
                                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {post.readTime}</span>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">{post.title}</h3>
                                <p className="text-gray-600 mb-6 flex-grow">{post.excerpt}</p>
                                <button className="flex items-center gap-2 text-orange-600 font-bold group-hover:text-rose-600 transition-colors mt-auto">
                                    Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AnimatedBackground>
    );
}
