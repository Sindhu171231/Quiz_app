import React, { useState, useEffect } from "react";
import QuizStart from "./components/QuizStart";
import QuizQuestion from "./components/QuizQuestion";
import QuizResult from "./components/QuizResult";
import SidebarRules from "./components/SidebarRules";

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [results, setResults] = useState([]);
  const [showRules, setShowRules] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const TAB_SWITCH_LIMIT = 3;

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
  // Submit Quiz
  // -----------------------------
  const submitQuiz = async (forceSubmit = false) => {
    let finalAnswers = { ...answers };

    if (forceSubmit || tabSwitchCount >= TAB_SWITCH_LIMIT) {
      // Fill unanswered with null if forced submit
      questions.forEach((q) => {
        if (!(q.id in finalAnswers)) {
          finalAnswers[q.id] = null;
        }
      });
    } else {
      const unanswered = [];
      questions.forEach((q) => {
        if (!(q.id in answers)) {
          unanswered.push(q.id);
        }
      });

      if (unanswered.length > 0) {
        alert(
          `Please answer all questions before submitting!\nUnanswered Questions: ${unanswered.join(
            ", "
          )}`
        );
        return;
      }
    }

    const res = await fetch("http://localhost:5000/quiz/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ answers: finalAnswers }),
    });

    const data = await res.json();
    setScore(data.score);
    setResults(data.results || []);
  };

  // -----------------------------
  // Timer
  // -----------------------------
  useEffect(() => {
    if (!quizStarted || score !== null) return;

    if (timeLeft <= 0) {
      alert("Time is up! Submitting quiz...");
      submitQuiz(true);
      return;
    }

    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, quizStarted, score]);

  // -----------------------------
  // Tab switch detection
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
          submitQuiz(true);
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
  }, [quizStarted, score]);

  // -----------------------------
  // Render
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
    <div className="relative max-w-2xl mx-auto p-4">
      {/* Quiz Question Component */}
      <QuizQuestion
        question={questions[currentIndex]}
        index={currentIndex}
        total={questions.length}
        answers={answers}
        setAnswers={setAnswers}
        setCurrentIndex={setCurrentIndex}
        submitQuiz={() => submitQuiz(false)}
        timeLeft={timeLeft}
      />

      {/* Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-5 left-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 z-40"
      >
        Rules
      </button>

      <SidebarRules show={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </div>
  );
}

export default App;
