import React from "react";

/**
 * QuizRules Component
 * Shows rules in a sidebar or modal.
 */
function QuizRules({ closeRules }) {
  return (
    <div className="w-64 bg-white shadow-lg p-4 border-r border-gray-300 min-h-screen fixed left-0 top-0 z-50">
      <h2 className="text-xl font-bold mb-4">Quiz Rules</h2>
      <ul className="list-disc pl-5 text-gray-700">
        <li>Total time: 5 minutes</li>
        <li>All questions must be answered</li>
        <li>Copy, paste, cut, screenshots are disabled</li>
      </ul>
      <button
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        onClick={closeRules}
      >
        Close
      </button>
    </div>
  );
}

export default QuizRules;
