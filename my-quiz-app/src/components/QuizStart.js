import React from "react";

function QuizStart({ startQuiz, setShowRules }) {
  // Close rules popup and start quiz
  const handleStart = () => {
    setShowRules(false);
    startQuiz();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Quiz Rules</h1>
        <ul className="text-left mb-6 list-disc list-inside text-gray-700">
          <li>Total time: 5 minutes</li>
          <li>Answer all questions before submitting</li>
          <li>Tab Switching is disabled</li>
          <li>Once submitted, answers cannot be changed</li>
        </ul>
        <button
          onClick={handleStart}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

export default QuizStart;
