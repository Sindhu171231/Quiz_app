import React from "react";

/**
 * SidebarRules Component
 * Displays quiz rules in a sidebar that can be toggled on/off.
 *
 * Props:
 * - show: boolean -> whether to display the sidebar
 * - onClose: function -> function to close the sidebar
 */
function SidebarRules({ show, onClose }) {
  if (!show) return null; // Hide sidebar if `show` is false

  return (
    <div className="fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 p-4 overflow-auto">
      {/* Close button */}
      <button
        onClick={onClose}
        className="mb-4 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Close
      </button>

      {/* Title */}
      <h2 className="text-2xl font-bold mb-3">Quiz Rules</h2>

      {/* Rules list */}
      <ul className="list-disc pl-5 text-gray-700">
        <li>Total time: 5 minutes</li>
        <li>All questions must be answered</li>
        
        <li>Do not switch tabs more than 2 times</li>
        <li>Click "Close" to resume quiz</li>
      </ul>
    </div>
  );
}

export default SidebarRules;
