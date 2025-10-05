import React from "react";

/**
 * QuizResult Component
 * Shows score, total questions, each question with user's answer and correct answer,
 * and a button to retake the quiz.
 *
 * Props:
 * - score: number -> user's score
 * - total: number -> total questions
 * - results: array -> [{id, question, options, selected, correct}]
 * - retakeQuiz: function -> function to restart the quiz
 */
function QuizResult({ score, total, results, retakeQuiz }) {
  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">
        Your Score: {score} / {total}
      </h1>

      {/* List each question with selected & correct answers */}
      <div className="w-full max-w-3xl">
        {results.map((q, idx) => (
          <div
            key={q.id}
            className="bg-white p-4 mb-3 rounded shadow"
          >
            <h2 className="font-semibold">
              {idx + 1}. {q.question}
            </h2>
            <ul className="list-disc pl-5 mt-2">
              {q.options.map((opt, i) => (
                <li
                  key={i}
                  className={`${
                    q.selected === i + 1
                      ? "text-blue-600 font-bold"
                      : ""
                  } ${
                    q.correct === i + 1 ? "text-green-600 font-bold" : ""
                  }`}
                >
                  {opt}{" "}
                  {q.correct === i + 1 ? "(Correct)" : ""}
                  {q.selected === i + 1 && q.selected !== q.correct
                    ? "(Your choice)"
                    : ""}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Retake Quiz button */}
      <button
        onClick={retakeQuiz}
        className="mt-6 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Retake Quiz
      </button>
    </div>
  );
}

export default QuizResult;
