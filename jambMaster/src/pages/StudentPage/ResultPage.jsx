import { useLocation, useNavigate } from "react-router-dom";
import {
  Trophy,
  RefreshCw,
  BookOpen,
  Printer,
  ArrowRight,
  CheckCircle2,
  XCircle,
  CheckCheck,
  X,
  SkipForward,
  TrendingUp,
  LayoutDashboard,
  BookMarked,
  BarChart3,
  User,
} from "lucide-react";
import { useState } from "react";
import DashboardLayout from "../../../Layout/DashboardLayout";

function CircularProgress({ value, total, color }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / total) * circumference;

  return (
    <div className="relative w-20 h-20">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke="#e5e7eb"
          strokeWidth="8"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute inset-0 flex items-center justify-center font-bold text-lg">
        {value}
      </div>
    </div>
  );
}

function QuestionItem({ item }) {
  const isCorrect = item.status === "correct";
  const isIncorrect = item.status === "incorrect";
  const isSkipped = item.status === "skipped";

  return (
    <div
      className={`p-5 rounded-xl border-l-4 bg-slate-50 ${
        isCorrect
          ? "border-green-500"
          : isIncorrect
            ? "border-red-500"
            : "border-slate-400"
      }`}
    >
      <div className="flex justify-between mb-2">
        <span className="text-xs font-bold text-slate-400 uppercase">
          Question {item.id}
        </span>

        {isCorrect && <CheckCircle2 size={20} className="text-green-600" />}
        {isIncorrect && <XCircle size={20} className="text-red-600" />}
        {isSkipped && <SkipForward size={20} className="text-slate-500" />}
      </div>

      <p className="font-medium text-slate-800 mb-4">{item.text}</p>

      <div className="grid gap-3">
        {item.yourAnswer && (
          <div
            className={`p-3 rounded-lg text-sm font-medium flex gap-2 items-center ${
              isCorrect
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {isCorrect ? <CheckCheck size={16} /> : <X size={16} />}
            {item.yourAnswer} (Your Answer)
          </div>
        )}

        {!isCorrect && (
          <div className="p-3 rounded-lg text-sm font-medium flex gap-2 items-center bg-green-50 text-green-800 border border-green-200">
            <CheckCheck size={16} />
            {item.correctAnswer} (Correct Answer)
          </div>
        )}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeNav, setActiveNav] = useState("practice");

  const result = location.state || {};

  const score = result.score || 0;
  const total = result.total || 0;
  const questions = result.questions || [];

  const wrong = questions.filter((item) => item.status === "incorrect").length;

  const skipped = total - questions.length;

  const percentage = total ? (score / total) * 100 : 0;

  const navItems = [
    { id: "home", icon: LayoutDashboard, label: "Home" },
    { id: "practice", icon: BookMarked, label: "Practice" },
    { id: "analysis", icon: BarChart3, label: "Analysis" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <DashboardLayout>
      <div className="flex-1 md:ml-64 px-4 md:px-8 py-6 pb-28">
        <main className="max-w-7xl mx-auto space-y-8">
          {/* Hero */}
          <section className="rounded-2xl p-8 md:p-12 text-center bg-gradient-to-br from-blue-900 to-blue-700 text-white">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto">
                <Trophy size={30} />
              </div>

              <h1 className="text-3xl md:text-5xl font-black">
                Practice Complete 🎉
              </h1>

              <p className="text-blue-100 max-w-2xl mx-auto">
                Great work! Here is your real performance summary.
              </p>
            </div>
          </section>

          {/* Score */}
          <section className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow text-center">
              <p className="text-xs uppercase font-bold text-slate-400 mb-3">
                Final Score
              </p>

              <div className="flex items-end justify-center gap-2">
                <span className="text-6xl font-black text-blue-900">
                  {score}
                </span>
                <span className="text-3xl text-slate-300">/ {total}</span>
              </div>

              <div className="w-full h-3 bg-slate-100 rounded-full mt-6 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-900 to-blue-500 rounded-full"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <p className="mt-3 text-sm text-slate-400">
                {percentage.toFixed(0)}% Score
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-5 rounded-2xl shadow">
                <p className="text-xs font-bold text-slate-400 uppercase">
                  Correct
                </p>
                <h2 className="text-3xl font-black text-green-600">{score}</h2>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow">
                <p className="text-xs font-bold text-slate-400 uppercase">
                  Wrong
                </p>
                <h2 className="text-3xl font-black text-red-600">{wrong}</h2>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow">
                <p className="text-xs font-bold text-slate-400 uppercase">
                  Skipped
                </p>
                <h2 className="text-3xl font-black text-slate-500">
                  {skipped}
                </h2>
              </div>
            </div>
          </section>

          {/* Breakdown */}
          <section className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold mb-8">Performance Breakdown</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex items-center gap-4">
                <CircularProgress value={score} total={total} color="#16a34a" />
                <div>
                  <p className="font-bold">Correct</p>
                  <p className="text-sm text-slate-400">Strong performance</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <CircularProgress value={wrong} total={total} color="#dc2626" />
                <div>
                  <p className="font-bold">Incorrect</p>
                  <p className="text-sm text-slate-400">Needs review</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <CircularProgress
                  value={skipped}
                  total={total}
                  color="#64748b"
                />
                <div>
                  <p className="font-bold">Skipped</p>
                  <p className="text-sm text-slate-400">Time management</p>
                </div>
              </div>
            </div>
          </section>

          {/* Answers */}
          <section className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold mb-6">Review Answers</h2>

            <div className="space-y-4">
              {questions.map((item) => (
                <QuestionItem key={item.id} item={item} />
              ))}
            </div>
          </section>

          {/* Actions */}
          <section className="flex flex-col md:flex-row gap-4">
            <button
              onClick={() => navigate("/practiceQuestions")}
              className="flex-1 bg-blue-900 text-white py-4 rounded-xl font-bold flex justify-center gap-2"
            >
              <RefreshCw size={18} />
              Retake Practice
            </button>

            <button
              onClick={() => navigate("/lessonPage")}
              className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold flex justify-center gap-2"
            >
              <BookOpen size={18} />
              Back to Lessons
            </button>

            <button className="flex-1 bg-slate-100 text-slate-800 py-4 rounded-xl font-bold flex justify-center gap-2">
              <Printer size={18} />
              Print Result
            </button>
          </section>
        </main>
      </div>

      {/* Mobile Nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white px-4 py-3 flex justify-around shadow z-50">
        {navItems.map(({ id, icon: Icon, label }) => {
          const active = activeNav === id;

          return (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={`flex flex-col items-center gap-1 ${
                active ? "text-blue-800" : "text-slate-400"
              }`}
            >
              <Icon size={22} />
              <span className="text-[10px] font-bold uppercase">{label}</span>
            </button>
          );
        })}
      </nav>
    </DashboardLayout>
  );
}
