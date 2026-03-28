import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFetchQuestions } from "../hooks/useFetchQuestions";
import { useTimer } from "../hooks/useTimer";
import QuestionCard from "../components/custom/QuestionCard";
import Timer from "../components/common/Timer";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import AnimatedBackground from "../components/common/AnimatedBackground";

export default function MockTestPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const mockTestData = location.state?.mockTestData || null;

    // --- 1. Handle Missing Data ---
    if (!mockTestData) {
        return (
            <AnimatedBackground>
                <div className="min-h-screen flex flex-col items-center justify-center relative z-10 px-4">
                    <div className="bg-white/60 backdrop-blur-xl p-10 rounded-[2rem] shadow-2xl border border-white/50 text-center max-w-md w-full">
                        <div className="mx-auto w-16 h-16 bg-red-100/80 rounded-full flex items-center justify-center mb-6 shadow-inner">
                            <AlertCircle className="w-8 h-8 text-red-500" />
                        </div>
                        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-600 mb-4 tracking-tight drop-shadow-sm">
                            Test Data Missing
                        </h2>
                        <p className="text-gray-700 text-lg mb-8 bg-white/40 py-2 px-4 rounded-xl border border-white/30 shadow-sm inline-block">
                            Could not load the test. Please generate it again.
                        </p>
                        <button
                            onClick={() => navigate("/mocktest")}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-6 py-4 rounded-2xl shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all"
                        >
                            Return to Generator
                        </button>
                    </div>
                </div>
            </AnimatedBackground>
        );
    }

    // --- 2. Extract Questions ---
    let questions = [];
    if (Array.isArray(mockTestData)) {
        questions = mockTestData;
    } else if (mockTestData && typeof mockTestData === "object") {
        questions = Array.isArray(mockTestData.questions) ? mockTestData.questions : [];
    }

    // --- 3. Initialize Hooks ---
    const handleSubmitQuiz = (answers) => {
        navigate("/analysis", { state: { questions: questions, userAnswers: answers } });
    };

    const {
        currentQuestion,
        currentQuestionIndex,
        totalQuestions,
        selectedAnswer,
        userAnswers,
        isLastQuestion,
        handleSelectAnswer,
        handleNextQuestion,
    } = useFetchQuestions(questions);

    const { formattedTime } = useTimer(600, () => {
        handleSubmitQuiz(userAnswers);
    });

    // --- 4. Render the Interactive Quiz ---
    return (
        <AnimatedBackground>
            <div className="min-h-screen py-8 px-4 sm:px-6 md:py-12 relative z-10">
                <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
                    
                    {/* Header: Timer and Progress */}
                    <div className="bg-white/60 backdrop-blur-xl border border-white/50 shadow-lg rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
                        <div className="text-center sm:text-left pointer-events-none">
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-800 to-purple-800 tracking-tight drop-shadow-sm">
                                Intelligence Assessment
                            </h1>
                            <p className="mt-2 text-indigo-900/70 font-medium inline-flex items-center gap-2 bg-white/40 px-3 py-1 rounded-full shadow-sm text-sm sm:text-base">
                                Question {currentQuestionIndex + 1} of {totalQuestions}
                            </p>
                        </div>
                        
                        {/* Timer Badge */}
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100/50 shadow-md rounded-2xl px-6 py-3 min-w-[140px] flex justify-center border-b-4 border-b-red-200">
                            <Timer formattedTime={formattedTime} />
                        </div>
                    </div>

                    {/* Progress Bar (Advanced) */}
                    <div className="relative pt-1">
                        <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-white/40 shadow-inner border border-gray-200/50">
                            <div
                                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
                                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500 ease-out relative"
                            >
                                <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-pulse"></div>
                            </div>
                        </div>
                    </div>

                    {/* Question Card Component */}
                    <QuestionCard
                        question={currentQuestion}
                        selectedAnswer={selectedAnswer}
                        onSelectAnswer={handleSelectAnswer}
                    />

                    {/* Controls: Next / Submit */}
                    <div className="flex justify-center sm:justify-end pt-2 sm:pt-4">
                        {!isLastQuestion ? (
                            <button
                                onClick={handleNextQuestion}
                                disabled={!selectedAnswer}
                                className="w-full sm:w-auto justify-center px-6 sm:px-10 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-2xl shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:text-gray-500 disabled:shadow-none disabled:transform-none disabled:cursor-not-allowed group flex items-center gap-3 border border-indigo-400/30"
                            >
                                Next Question
                                <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        ) : (
                            <button
                                onClick={() => handleSubmitQuiz(userAnswers)}
                                disabled={!selectedAnswer}
                                className="w-full sm:w-auto justify-center px-6 sm:px-10 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-lg font-bold rounded-2xl shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:text-gray-500 disabled:shadow-none disabled:transform-none disabled:cursor-not-allowed group flex items-center gap-3 border border-teal-400/30"
                            >
                                Submit Final Answers
                                <CheckCircle size={22} className="group-hover:scale-110 transition-transform" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </AnimatedBackground>
    );
}
