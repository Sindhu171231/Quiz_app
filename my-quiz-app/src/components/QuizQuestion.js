import React from "react";

function QuizQuestion({
  question,
  index,
  total,
  answers,
  setAnswers,
  setCurrentIndex,
  submitQuiz,
  timeLeft,
}) {
  // Handle answer selection
  const handleOptionChange = (e) => {
    setAnswers({ ...answers, [question.id]: parseInt(e.target.value) });
  };

  // Convert seconds -> mm:ss
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-xl">
        {/* Header with Question Number + Timer */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg text-gray-600">
            Question {index + 1} of {total}
          </h2>
          <span className="text-red-600 font-semibold">
            Time Left: {formatTime(timeLeft)}
          </span>
        </div>

        {/* Question */}
        <p className="text-2xl font-semibold text-gray-800 mb-6">
          {question.question}
        </p>

        {/* Options */}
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

        {/* Navigation + Submit Buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setCurrentIndex(index - 1)}
            disabled={index === 0}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 disabled:opacity-50"
          >
            Previous
          </button>

          {index < total - 1 ? (
            <button
              onClick={() => setCurrentIndex(index + 1)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Next
            </button>
          ) : (
            <button
              onClick={submitQuiz}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Submit Quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizQuestion;
