import React, { useState, useEffect, useCallback } from "react";
import QuizStart from "./components/QuizStart";
import QuizQuestion from "./components/QuizQuestion";
import QuizResult from "./components/QuizResult";
import SidebarRules from "./components/SidebarRules";

function App() {
  // -----------------------------
  // State Variables
  // -----------------------------
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [results, setResults] = useState([]);
  const [showRules, setShowRules] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const TAB_SWITCH_LIMIT = 3;

  // -----------------------------
  // Submit Quiz (manual or auto)
  // -----------------------------
  const submitQuiz = useCallback(
    async (forceSubmit = false) => {
      let finalAnswers = { ...answers };

      if (forceSubmit || tabSwitchCount >= TAB_SWITCH_LIMIT) {
        // Auto submit: unanswered questions = null
        questions.forEach((q, idx) => {
          if (!(idx in finalAnswers)) finalAnswers[idx] = null;
        });
      } else {
        // Manual submit → check for unanswered questions
        const unanswered = [];
        questions.forEach((q, idx) => {
          if (!(idx in answers)) unanswered.push(idx + 1);
        });

        if (unanswered.length > 0) {
          alert(
            `Please answer all questions before submitting!\nUnanswered Questions: ${unanswered.join(
              ", "
            )}`
          );
          return; // Stop submission
        }
      }

      // Submit to backend
      const res = await fetch("http://localhost:5000/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: finalAnswers }),
      });

      const data = await res.json();
      setScore(data.score);
      setResults(data.results || []);
    },
    [answers, questions, tabSwitchCount]
  );

  // -----------------------------
  // Timer Countdown
  // -----------------------------
  useEffect(() => {
    if (!quizStarted || score !== null) return;

    if (timeLeft <= 0) {
      alert("Time is up! Quiz will be submitted automatically.");
      submitQuiz(true);
      return;
    }

    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, quizStarted, score, submitQuiz]);

  // -----------------------------
  // Tab Switch Detection
  // -----------------------------
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!quizStarted || score !== null || !document.hidden) return;

      setTabSwitchCount((prev) => {
        const newCount = prev + 1;

        if (newCount >= TAB_SWITCH_LIMIT) {
          alert(
            `You switched tabs ${newCount} times. Quiz will now be submitted automatically.`
          );
          submitQuiz(true); // force auto-submit
        } else {
          alert(
            `Warning: You switched tabs ${newCount} time(s). Max allowed: ${TAB_SWITCH_LIMIT}.`
          );
        }

        return newCount;
      });
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [quizStarted, score, submitQuiz]);

  // -----------------------------
  // Start Quiz
  // -----------------------------
  const startQuiz = async () => {
    const res = await fetch("http://localhost:5000/quiz/questions");
    const data = await res.json();

    setQuestions(data);
    setQuizStarted(true);
    setTimeLeft(300);
    setAnswers({});
    setCurrentIndex(0);
    setScore(null);
    setResults([]);
    setTabSwitchCount(0);
    setSidebarOpen(false);
  };

  // -----------------------------
  // Render Logic
  // -----------------------------
  if (showRules)
    return <QuizStart startQuiz={startQuiz} setShowRules={setShowRules} />;

  if (!quizStarted) return null;

  if (score !== null)
    return (
      <QuizResult
        results={results}
        score={score}
        total={questions.length}
        retakeQuiz={startQuiz}
      />
    );

  return (
    <div className="relative">
      {/* Quiz Question */}
      <QuizQuestion
        question={questions[currentIndex]}
        index={currentIndex}
        total={questions.length}
        answers={answers}
        setAnswers={setAnswers}
        setCurrentIndex={setCurrentIndex}
        submitQuiz={() => submitQuiz(false)} // manual submit triggers unanswered alert
        timeLeft={timeLeft}
      />

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-5 left-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 z-40"
      >
        Rules
      </button>

      {/* Sidebar */}
      <SidebarRules show={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}

export default App;
