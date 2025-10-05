import React, { useEffect, useState } from "react";

function QuizQuestion({ question, index, total, answers, setAnswers, setCurrentIndex, submitQuiz }) {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          alert("Time's up! Submitting quiz...");
          submitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitQuiz]);

  // Handle answer selection
  const handleOptionChange = (e) => {
    setAnswers({ ...answers, [question.id]: parseInt(e.target.value) });
  };

  // Convert seconds to mm:ss
  const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  // Disable right-click, copy, paste, screenshot
  useEffect(() => {
    const disableActions = (e) => e.preventDefault();
    document.addEventListener("contextmenu", disableActions);
    document.addEventListener("copy", disableActions);
    document.addEventListener("paste", disableActions);
    document.addEventListener("keydown", (e) => {
      if (e.key === "PrintScreen") {
        e.preventDefault();
        alert("Screenshots are disabled!");
      }
    });
    return () => {
      document.removeEventListener("contextmenu", disableActions);
      document.removeEventListener("copy", disableActions);
      document.removeEventListener("paste", disableActions);
    };
  }, []);

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg text-gray-600">
            Question {index + 1} of {total}
          </h2>
          <span className="text-red-500 font-bold">Time Left: {formatTime(timeLeft)}</span>
        </div>
        <p className="text-2xl font-semibold text-gray-800 mb-6">{question.question}</p>

        <div className="space-y-4">
          {question.options.map((opt, i) => (
            <label
              key={i}
              className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-indigo-50 transition"
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={i + 1}
                checked={answers[question.id] === i + 1}
                onChange={handleOptionChange}
                className="form-radio h-5 w-5 text-indigo-600"
              />
              <span className="ml-3 text-gray-700">{opt}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between mt-6">
          {index > 0 ? (
            <button
              onClick={() => setCurrentIndex(index - 1)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Previous
            </button>
          ) : <div></div>}

          {index < total - 1 ? (
            <button
              onClick={() => setCurrentIndex(index + 1)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitQuiz}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizQuestion;
