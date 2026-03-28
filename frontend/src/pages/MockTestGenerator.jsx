import React, { useState } from "react";
import { generateMockTest } from "../lib/openaiClient";
import { generatePrompt } from "../lib/testGenerator";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2, Sparkles, BookOpen, Layers, Hash, FileText } from "lucide-react";
import AnimatedBackground from "../components/common/AnimatedBackground";

export default function MockTestGenerator() {
    const [topic, setTopic] = useState("");
    const [difficulty, setDifficulty] = useState("medium");
    const [questionCount, setQuestionCount] = useState(10);
    const [questionType, setQuestionType] = useState("multiple choice");
    const [extraInstructions, setExtraInstructions] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleGenerate = async () => {
        if (!topic.trim()) {
            toast.error("Please enter a topic");
            return;
        }

        setIsLoading(true);

        const prompt = generatePrompt({
            topic,
            difficulty,
            questionCount,
            questionType,
            extraInstructions,
        });

        try {
            const result = await generateMockTest(prompt);

            if (result.success === true && result.test) {
                toast.success("Test generated successfully!");
                navigate("/mocktestpage", { state: { mockTestData: result.test } });
            } else {
                const errorMsg = result.message || "Failed to generate test.";
                toast.error(errorMsg);
                console.error("Validation Failed:", result);
            }
        } catch (error) {
            console.error("Error generating mock test:", error);
            const msg = error.message || "Network Error";
            toast.error(msg);
            if (msg.includes("Unauthorized")) {
                toast.info("Redirecting to login...");
                navigate("/login");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatedBackground>
            <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-3xl w-full space-y-8">
                    <div className="text-center animate-fade-in-up">
                        <div className="mx-auto h-16 w-16 text-indigo-600 bg-indigo-100/80 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-indigo-200">
                            <Sparkles className="h-8 w-8" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-900 tracking-tight drop-shadow-sm mb-4">
                            Configure Your Test
                        </h2>
                        <p className="max-w-lg mx-auto text-lg text-gray-700 bg-white/40 backdrop-blur-sm py-2 px-6 rounded-full border border-white/60 shadow-sm">
                            AI-powered assessment tailored to your needs
                        </p>
                    </div>

                    <div className="bg-white/60 backdrop-blur-xl py-10 px-6 sm:px-12 shadow-2xl rounded-[2.5rem] border border-white/50 relative overflow-hidden">
                        {/* Decorative internal glare */}
                        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"></div>

                        <form className="space-y-8 relative z-10">
                            {/* Topic */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2 group-focus-within:text-indigo-600 transition-colors">
                                    <BookOpen className="w-4 h-4" />
                                    Topic / Subject
                                </label>
                                <input
                                    type="text"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    placeholder="e.g. Photosynthesis, World War II, React Hooks"
                                    className="block w-full px-5 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white sm:text-lg transition-all"
                                    disabled={isLoading}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Difficulty */}
                                <div className="group">
                                    <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2 group-focus-within:text-indigo-600 transition-colors">
                                        <Layers className="w-4 h-4" />
                                        Difficulty
                                    </label>
                                    <select
                                        value={difficulty}
                                        onChange={(e) => setDifficulty(e.target.value)}
                                        className="block w-full px-5 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white sm:text-lg transition-all appearance-none cursor-pointer"
                                        disabled={isLoading}
                                    >
                                        <option value="easy">Easy</option>
                                        <option value="medium">Medium</option>
                                        <option value="hard">Hard</option>
                                    </select>
                                </div>

                                {/* Number of questions */}
                                <div className="group">
                                    <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2 group-focus-within:text-indigo-600 transition-colors">
                                        <Hash className="w-4 h-4" />
                                        Number of Questions
                                    </label>
                                    <input
                                        type="number"
                                        value={questionCount}
                                        onChange={(e) => setQuestionCount(e.target.value)}
                                        min="1"
                                        max="50"
                                        className="block w-full px-5 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white sm:text-lg transition-all"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Question type */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2 group-focus-within:text-indigo-600 transition-colors">
                                    <FileText className="w-4 h-4" />
                                    Question Type
                                </label>
                                <select
                                    value={questionType}
                                    onChange={(e) => setQuestionType(e.target.value)}
                                    className="block w-full px-5 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white sm:text-lg transition-all appearance-none cursor-pointer"
                                    disabled={isLoading}
                                >
                                    <option value="multiple choice">Multiple Choice</option>
                                </select>
                            </div>

                            {/* Extra instructions */}
                            <div className="group">
                                <label className="block text-sm font-semibold text-gray-800 mb-2 transition-colors">
                                    Extra Instructions <span className="text-gray-400 font-normal">(Optional)</span>
                                </label>
                                <textarea
                                    value={extraInstructions}
                                    onChange={(e) => setExtraInstructions(e.target.value)}
                                    rows={3}
                                    placeholder="Any specific focus areas or constraints?"
                                    className="block w-full px-5 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/60 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-400 focus:bg-white sm:text-lg transition-all resize-none"
                                    disabled={isLoading}
                                />
                            </div>

                            {/* Generate button */}
                            <div className="pt-4">
                                <button
                                    type="button"
                                    onClick={handleGenerate}
                                    disabled={isLoading}
                                    className="w-full flex justify-center py-4 px-6 border border-transparent rounded-2xl shadow-xl text-lg font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:-translate-y-1 hover:shadow-2xl"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-3">
                                            <Loader2 className="animate-spin h-6 w-6" />
                                            <span>Building Neural Pathways...</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-3">
                                            <Sparkles className="h-6 w-6" />
                                            <span>Generate Intelligence</span>
                                        </div>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AnimatedBackground>
    );
}
