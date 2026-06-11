// ─── Data ────────────────────────────────────────────────────────────────────

const ALL_QUESTIONS = QUESTION;
import { useState, useEffect } from "react";
import {
  Timer,
  ArrowLeft,
  CheckCircle,
  Save,
  AlertCircle,
  Award,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../../../Layout/DashboardLayout";
import { QUESTION } from "../../Data/QuestionData";

// ... Keep ALL_QUESTIONS array the same ...
function QuestionCell({ q, current, onClick }) {
  const isCurrent = q.n === current;

  return (
    <button
      onClick={() => onClick(q.n)}
      className={`h-10 w-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all
        ${
          isCurrent
            ? "bg-blue-700 text-white"
            : q.state === "answered"
              ? "bg-blue-700 text-white"
              : q.state === "review"
                ? "bg-amber-600 text-white"
                : "bg-white border border-slate-300 text-slate-600"
        }`}
    >
      {q.n}
    </button>
  );
}

function OptionButton({ opt, selected, onSelect }) {
  const isSelected = selected === opt.id;

  return (
    <button
      onClick={() => onSelect(opt.id)}
      className={`w-full text-left px-6 py-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-4
        ${
          isSelected
            ? "border-blue-700 bg-blue-50 text-blue-700"
            : "border-slate-200 bg-white hover:border-blue-300"
        }`}
    >
      <span
        className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm
          ${
            isSelected
              ? "bg-blue-700 text-white"
              : "bg-slate-100 text-slate-600"
          }`}
      >
        {opt.id}
      </span>
      <span className="font-medium">{opt.text}</span>
    </button>
  );
}

function useTimer(initial = 9000) {
  // 2 hours for multiple subjects
  const [seconds, setSeconds] = useState(initial);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

// ... Keep QuestionCell and OptionButton components the same ...

export default function PracticeQuestions() {
  const navigate = useNavigate();
  const location = useLocation();
  const timer = useTimer();

  // Get subjects from navigation (includes English + 3 selected subjects)
  const allSubjects = location.state?.subjects || [
    "Mathematics",
    "English",
    "Physics",
    "Chemistry",
  ];
  const [currentSubjectIndex, setCurrentSubjectIndex] = useState(0);
  const [subjectAnswers, setSubjectAnswers] = useState({});
  const [showSubjectCompleteModal, setShowSubjectCompleteModal] =
    useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const currentSubject = allSubjects[currentSubjectIndex];

  // Filter questions for current subject
  const subjectQuestions = ALL_QUESTIONS.filter(
    (q) => q.subject === currentSubject,
  );
  const TOTAL_QUESTIONS = subjectQuestions.length;

  // Load or initialize answers for current subject
  const [currentAnswers, setCurrentAnswers] = useState(() => {
    return subjectAnswers[currentSubject] || {};
  });

  // Build question states for current subject
  const buildInitialQuestions = () => {
    const savedStates = subjectAnswers[`${currentSubject}_states`];
    if (savedStates) return savedStates;

    return subjectQuestions.map((_, index) => ({
      n: index + 1,
      state: "empty",
      questionId: subjectQuestions[index].id,
    }));
  };

  const [questions, setQuestions] = useState(buildInitialQuestions);
  const [currentQ, setCurrentQ] = useState(1);

  const answered = questions.filter((q) => q.state === "answered").length;
  const progress = Math.round((answered / TOTAL_QUESTIONS) * 100);
  const currentQuestionData = subjectQuestions[currentQ - 1];

  // Save current subject answers when they change
  useEffect(() => {
    setSubjectAnswers((prev) => ({
      ...prev,
      [currentSubject]: currentAnswers,
      [`${currentSubject}_states`]: questions,
    }));
  }, [currentAnswers, questions, currentSubject]);

  const handleSelect = (optionId) => {
    setCurrentAnswers((prev) => ({
      ...prev,
      [currentQuestionData.id]: optionId,
    }));

    setQuestions((prev) =>
      prev.map((q) =>
        q.n === currentQ && q.state !== "answered"
          ? { ...q, state: "answered" }
          : q,
      ),
    );
  };

  const handleMarkForReview = () => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.n === currentQ
          ? { ...q, state: q.state === "review" ? "answered" : "review" }
          : q,
      ),
    );
  };

  const handleNextQuestion = () => {
    if (currentQ < TOTAL_QUESTIONS) {
      setCurrentQ(currentQ + 1);
    } else {
      // Last question of current subject - show completion modal
      setShowSubjectCompleteModal(true);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQ > 1) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleQuestionClick = (questionNumber) => {
    setCurrentQ(questionNumber);
  };

  const goToNextSubject = () => {
    if (currentSubjectIndex + 1 < allSubjects.length) {
      // Move to next subject
      setCurrentSubjectIndex(currentSubjectIndex + 1);
      setCurrentQ(1);
      setShowSubjectCompleteModal(false);

      // Load answers for next subject
      const nextSubject = allSubjects[currentSubjectIndex + 1];
      setCurrentAnswers(subjectAnswers[nextSubject] || {});
    } else {
      // All subjects completed - show final submission
      setShowSubmitModal(true);
    }
  };

  const handleSubmitExam = () => {
    setShowSubmitModal(true);
  };

  const confirmSubmit = () => {
    // Calculate overall score across all subjects
    let totalCorrect = 0;
    let totalQuestions = 0;
    const subjectResults = {};

    allSubjects.forEach((subject) => {
      const questions = ALL_QUESTIONS.filter((q) => q.subject === subject);
      const answers = subjectAnswers[subject] || {};
      let correct = 0;

      questions.forEach((q) => {
        if (answers[q.id] === q.correct) {
          correct++;
        }
      });

      subjectResults[subject] = {
        correct,
        total: questions.length,
        score: (correct / questions.length) * 100,
      };

      totalCorrect += correct;
      totalQuestions += questions.length;
    });

    const overallScore = (totalCorrect / totalQuestions) * 100;

    navigate("/student/results", {
      state: {
        subjects: allSubjects,
        results: subjectResults,
        overallScore: overallScore,
        totalCorrect: totalCorrect,
        totalQuestions: totalQuestions,
        answers: subjectAnswers,
      },
    });
  };

  const getSelectedAnswer = () => {
    const questionId = currentQuestionData?.id;
    return currentAnswers[questionId] || null;
  };

  if (!currentQuestionData) {
    return (
      <DashboardLayout>
        <div className="min-h-screen flex items-center justify-center bg-[#f7f9ff]">
          <div className="text-center">
            <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-slate-800">
              No Questions Available
            </h2>
            <p className="text-slate-600 mt-2">
              No questions found for {currentSubject}
            </p>
            <button
              onClick={() => navigate(-1)}
              className="mt-4 bg-blue-700 text-white px-6 py-2 rounded-xl"
            >
              Go Back
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen flex flex-col bg-[#f7f9ff] text-slate-900 font-sans">
        {/* Subject Complete Modal */}
        {showSubjectCompleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
              <div className="text-center">
                <Award size={48} className="mx-auto text-green-500 mb-4" />
                <h3 className="text-2xl font-bold mb-2">Subject Complete!</h3>
                <p className="text-slate-600 mb-4">
                  You've completed {currentSubject}!
                  {currentSubjectIndex + 1 < allSubjects.length
                    ? ` Ready to move to ${allSubjects[currentSubjectIndex + 1]}?`
                    : " You've completed all subjects!"}
                </p>
                <div className="bg-blue-50 p-4 rounded-xl mb-6">
                  <p className="text-sm text-slate-600">Progress Summary</p>
                  <p className="text-2xl font-bold text-blue-700">
                    {answered}/{TOTAL_QUESTIONS} Answered
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowSubjectCompleteModal(false)}
                  className="flex-1 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-semibold hover:bg-slate-200"
                >
                  Review Questions
                </button>
                <button
                  onClick={goToNextSubject}
                  className="flex-1 bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800"
                >
                  {currentSubjectIndex + 1 < allSubjects.length
                    ? "Next Subject"
                    : "Submit Exam"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Submit Modal */}
        {showSubmitModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4">
              <h3 className="text-2xl font-bold mb-4">Submit All Subjects?</h3>
              <p className="text-slate-600 mb-6">
                You've completed all subjects. Are you ready to submit your
                exam?
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowSubmitModal(false)}
                  className="flex-1 bg-slate-100 text-slate-700 px-6 py-3 rounded-xl font-semibold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmSubmit}
                  className="flex-1 bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800"
                >
                  Submit All
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-40 px-6 py-4 flex justify-between items-center shadow-[0_8px_32px_0_rgba(0,86,179,0.04)]">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-bold tracking-tighter text-blue-700">
              Academic Architect
            </h1>
            <div className="h-6 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                Mock Exam:
              </span>
              <span className="text-sm font-semibold text-blue-900">
                JAMB 2024
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-xl">
              <Timer size={18} className="text-blue-700" fill="currentColor" />
              <div className="flex flex-col leading-none">
                <span className="text-[10px] uppercase tracking-tighter font-bold text-slate-400">
                  Time Remaining
                </span>
                <span className="text-lg font-black tracking-tight text-slate-900">
                  {timer}
                </span>
              </div>
            </div>
            <button
              onClick={handleSubmitExam}
              className="bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-blue-800 active:scale-95 transition-all shadow-sm"
            >
              Submit Exam
            </button>
          </div>
        </header>

        {/* Main Grid - Same as before but with subject progress indicator */}
        <main
          className="flex-1 flex flex-col md:flex-row max-w-screen-2xl mx-auto w-full p-6 gap-6 overflow-hidden"
          style={{ height: "calc(100vh - 128px)" }}
        >
          <section className="flex flex-col gap-6 overflow-y-auto pr-2 flex-[65]">
            {/* Subject Header with Progress */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-xl text-white">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="text-blue-100 text-sm">Current Subject</span>
                  <h2 className="text-2xl font-bold">{currentSubject}</h2>
                </div>
                <div className="text-right">
                  <span className="text-blue-100 text-sm">
                    Subject Progress
                  </span>
                  <p className="text-2xl font-bold">
                    {currentSubjectIndex + 1} / {allSubjects.length}
                  </p>
                </div>
              </div>
              <div className="h-2 bg-blue-900/40 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{
                    width: `${((currentSubjectIndex + 1) / allSubjects.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question Card - Same as before */}
            <div className="bg-white p-10 rounded-[2rem] shadow-[0_32px_64px_rgba(0,86,179,0.04)]">
              <div className="flex items-center gap-4 mb-8">
                <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                  Question {currentQ}
                </span>
                <span className="text-slate-400 text-sm font-medium">
                  Topic: {currentQuestionData.topic}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-10 leading-tight">
                {currentQuestionData.text}
              </h2>

              <div className="grid grid-cols-1 gap-4">
                {currentQuestionData.options.map((opt) => (
                  <OptionButton
                    key={opt.id}
                    opt={opt}
                    selected={getSelectedAnswer()}
                    onSelect={handleSelect}
                  />
                ))}
              </div>
            </div>

            {/* Navigation - Same as before */}
            <div className="flex justify-between items-center py-4">
              <button
                onClick={handlePrevQuestion}
                disabled={currentQ === 1}
                className={`flex items-center gap-2 font-bold px-4 py-2 transition-colors
                  ${currentQ === 1 ? "text-slate-300 cursor-not-allowed" : "text-slate-400 hover:text-blue-700"}`}
              >
                <ArrowLeft size={18} />
                Previous Question
              </button>
              <div className="flex gap-4">
                <button
                  onClick={handleMarkForReview}
                  className="bg-slate-100 text-slate-500 font-bold px-8 py-3 rounded-xl hover:bg-slate-200 transition-colors"
                >
                  {questions[currentQ - 1]?.state === "review"
                    ? "Unmark Review"
                    : "Mark for Review"}
                </button>
                <button
                  onClick={handleNextQuestion}
                  className="bg-blue-700 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-800 transition-colors shadow-sm"
                >
                  {currentQ === TOTAL_QUESTIONS
                    ? "Complete Subject"
                    : "Next Question"}
                </button>
              </div>
            </div>
          </section>

          {/* Right Panel - Same as before but with subject list */}
          <aside className="flex flex-col gap-6 overflow-hidden flex-[35]">
            {/* Progress Card */}
            <div className="bg-blue-700 p-6 rounded-[2rem] shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <span className="text-blue-200 text-[10px] uppercase font-bold tracking-widest">
                      Current Subject Progress
                    </span>
                    <p className="text-white text-2xl font-black">
                      {answered}/{TOTAL_QUESTIONS}
                    </p>
                  </div>
                  <span className="text-blue-200 font-bold">
                    {progress}% Complete
                  </span>
                </div>
                <div className="h-3 w-full bg-blue-900/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full relative transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Subjects List */}
            <div className="bg-slate-100 p-6 rounded-[2rem]">
              <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-4">
                Subjects Overview
              </h4>
              <div className="space-y-2">
                {allSubjects.map((subject, idx) => {
                  const isCompleted = idx < currentSubjectIndex;
                  const isCurrent = idx === currentSubjectIndex;
                  const subjectData = subjectAnswers[subject];
                  const answeredCount = subjectData
                    ? Object.keys(subjectData).length
                    : 0;
                  const totalForSubject = ALL_QUESTIONS.filter(
                    (q) => q.subject === subject,
                  ).length;

                  return (
                    <div
                      key={subject}
                      className="flex justify-between items-center p-2 rounded-lg bg-white"
                    >
                      <div className="flex items-center gap-2">
                        {isCompleted && (
                          <CheckCircle size={14} className="text-green-500" />
                        )}
                        <span
                          className={`text-xs font-semibold ${isCurrent ? "text-blue-700" : "text-slate-700"}`}
                        >
                          {subject}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-500">
                          {isCompleted ? totalForSubject : answeredCount}/
                          {totalForSubject}
                        </span>
                        {isCurrent && (
                          <div className="w-2 h-2 rounded-full bg-blue-700 animate-pulse" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Question Map - Same as before */}
            <div className="flex-1 bg-blue-50 p-6 rounded-[2rem] flex flex-col overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-black uppercase tracking-tighter text-slate-400">
                  Question Map
                </h3>
                <div className="flex gap-3">
                  {[
                    { color: "bg-blue-700", label: "Answered" },
                    {
                      color: "bg-white border border-slate-300",
                      label: "Unanswered",
                    },
                    { color: "bg-amber-700", label: "Review" },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                      <span className="text-[10px] font-bold text-slate-400">
                        {l.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="grid gap-2 overflow-y-auto pb-2 pr-1"
                style={{
                  gridTemplateColumns: "repeat(auto-fill, minmax(36px, 1fr))",
                }}
              >
                {questions.map((q) => (
                  <QuestionCell
                    key={q.n}
                    q={q}
                    current={currentQ}
                    onClick={handleQuestionClick}
                  />
                ))}
              </div>
            </div>
          </aside>
        </main>

        {/* Footer */}
        <footer className="bg-white py-3 px-8 flex justify-between items-center border-t border-slate-100">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Exam Server Connected
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <Save size={12} />
              <span className="text-[11px] font-medium">
                Answers auto-saved
              </span>
            </div>
          </div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
            Candidate ID: SCH-2024-9182
          </span>
        </footer>
      </div>
    </DashboardLayout>
  );
}
