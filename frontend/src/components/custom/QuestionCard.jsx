import React from 'react';

/**
 * Displays a single question and its options.
 * @param {Object} question - The question object { stem, options }
 * @param {string} selectedAnswer - The user's currently selected answer
 * @param {function} onSelectAnswer - Callback to run when an option is clicked
 */
function QuestionCard({ question, selectedAnswer, onSelectAnswer }) {
    if (!question) {
        return (
            <div className="p-10 bg-white/60 backdrop-blur-xl shadow-2xl rounded-[2rem] border border-white/50 text-center animate-pulse">
                <div className="h-8 bg-gray-300/50 rounded w-3/4 mx-auto mb-6"></div>
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-16 bg-gray-200/50 rounded-2xl w-full"></div>
                    ))}
                </div>
            </div>
        );
    }

    const { stem, options = [] } = question;

    // Helper to get the correct option letter (A, B, C, D)
    const getOptionLetter = (index) => String.fromCharCode(65 + index);

    return (
        <div className="p-5 sm:p-6 md:p-10 bg-white/60 backdrop-blur-2xl shadow-2xl rounded-[2rem] sm:rounded-[2.5rem] border border-white/60 relative overflow-hidden transition-all duration-500">
            {/* Decorative abstract glow inside the card */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl pointer-events-none"></div>

            {/* Question Stem */}
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 leading-relaxed relative z-10 drop-shadow-sm">
                {stem}
            </h2>

            {/* Options List */}
            <div className="space-y-4 relative z-10">
                {options.map((option, index) => {
                    const isSelected = selectedAnswer === option;

                    // Determine button styling based on selection
                    const buttonClass = isSelected
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-xl shadow-indigo-500/30 scale-[1.02] ring-2 ring-white/50" 
                        : "bg-white/50 backdrop-blur-sm text-gray-800 border-white/60 hover:bg-white/90 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-1"; 

                    return (
                        <button
                            key={index}
                            onClick={() => onSelectAnswer(option)}
                            className={`w-full text-left p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border-2 font-medium transition-all duration-300 ease-out flex items-center min-h-[4rem] sm:min-h-0 ${buttonClass}`}
                        >
                            <span className={`shrink-0 flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full mr-3 sm:mr-4 text-xs sm:text-sm font-bold shadow-sm ${isSelected ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-600'}`}>
                                {getOptionLetter(index)}
                            </span>
                            <span className="text-base sm:text-lg leading-relaxed block break-words">{option}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default QuestionCard;