/* eslint-disable no-unused-vars */
import { useState } from "react";
import {
  Bell,
  UserCircle,
  LayoutDashboard,
  BookOpen,
  Timer,
  BarChart2,
  Users,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Sigma,
  Languages,
  Zap,
  FlaskConical,
  HelpCircle,
  Star,
  Home,
  BookMarked,
  ClipboardList,
  LineChart,
} from "lucide-react";
import DashboardLayout from "../../../Layout/DashboardLayout";
import { NavLink } from "react-router-dom";

// ─── Circular Progress ───────────────────────────────────────────────────────
function CircularProgress({ value, max = 100, size = 192, strokeWidth = 8 }) {
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / max) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#dde3eb"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="#003f87"
        strokeWidth={strokeWidth}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

// ─── Subject Card ─────────────────────────────────────────────────────────────
function SubjectCard({
  icon: Icon,
  color,
  bgColor,
  label,
  score,
  progress,
  chapters,
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-transparent hover:border-blue-200 transition-all group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 ${bgColor} ${color} rounded-xl`}>
          <Icon size={22} />
        </div>
        <span className="text-2xl font-black text-slate-800">{score}</span>
      </div>
      <h4 className="font-bold text-slate-800 mb-1">{label}</h4>
      <p className="text-xs text-slate-500 mb-4">{chapters}</p>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: progress,
            background: color.includes("blue")
              ? "#003f87"
              : color.includes("indigo")
                ? "#0070ea"
                : color.includes("amber")
                  ? "#983c00"
                  : "#16a34a",
          }}
        />
      </div>
    </div>
  );
}

// ─── Topic Item ───────────────────────────────────────────────────────────────
function TopicItem({ label, mastery, isStrength }) {
  return (
    <li
      className="p-3 bg-white rounded-lg shadow-sm flex justify-between items-center border-l-4 transition-all"
      style={{ borderColor: isStrength ? "#16a34a" : "#ba1a1a" }}
    >
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <span
        className={`text-xs px-2 py-0.5 rounded font-semibold ${isStrength ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}
      >
        {mastery}
      </span>
    </li>
  );
}

// ─── Sidebar Nav Item ─────────────────────────────────────────────────────────

// ─── Activity Item ────────────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
function ActivityItem({ icon: Icon, iconBg, title, time, desc, isLast }) {
  return (
    <div className={`flex gap-4 items-start relative ${!isLast ? "pb-6" : ""}`}>
      {!isLast && (
        <div className="absolute left-[11px] top-8 bottom-0 w-0.5 bg-slate-200" />
      )}
      <div
        className={`w-6 h-6 rounded-full ${iconBg} flex items-center justify-center text-white z-10 shrink-0`}
      >
        <Icon size={12} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
          <span className="text-xs text-slate-400 shrink-0">{time}</span>
        </div>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Overview() {
  const [activeNav, setActiveNav] = useState("dashboard");

  return (
    <DashboardLayout>
      <main className="flex-1 md:ml-64 px-6 md:px-12 py-10">
        {/* ── Main Content ── */}

        <div className="max-w-7xl mx-auto space-y-8">
          {/* Overview Header */}
          <section className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2">
                Your Academic Progress
              </h1>
              <p className="text-slate-500 max-w-lg text-sm leading-relaxed">
                Lumina Academy has tracked your activity over the last 30 days.
                You are currently in the top 5% of students preparing for the
                2024 session.
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              {[
                { label: "Study Time", value: "124h 15m" },
                { label: "Practice Score", value: "78%" },
                { label: "Lessons", value: "42/60" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex-1 md:flex-none px-6 py-4 bg-blue-50 rounded-xl"
                >
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
                    {label}
                  </span>
                  <span className="text-xl font-bold text-blue-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* JAMB Readiness + Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Readiness Score */}
            <div className="lg:col-span-4 bg-white/70 backdrop-blur-xl border border-white/30 p-8 rounded-xl flex flex-col items-center justify-center text-center shadow-xl shadow-blue-900/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/30 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 relative z-10">
                JAMB Readiness Score
              </span>
              <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                <CircularProgress value={85} />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-black text-slate-800">85</span>
                  <span className="text-xs font-bold text-slate-400">
                    READY
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                Your score is based on recent mock performance and curriculum
                completion.
              </p>
              <button className="text-blue-700 font-bold text-sm flex items-center gap-1 group">
                View detailed breakdown
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>

            {/* Recent Activity */}
            <div className="lg:col-span-8 bg-blue-50/60 p-8 rounded-xl">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-600">
                  Recent Activity
                </h3>
                <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full uppercase tracking-widest">
                  Last 24 Hours
                </span>
              </div>
              <div className="space-y-0">
                <ActivityItem
                  icon={HelpCircle}
                  iconBg="bg-[#0056b3]"
                  title="Physics: Electromagnetism Quiz"
                  time="2h ago"
                  desc="Scored 18/20. Improved by 12% since last attempt."
                />
                <ActivityItem
                  icon={BookOpen}
                  iconBg="bg-[#0070ea]"
                  title="English: Common Errors in Sentence Construction"
                  time="5h ago"
                  desc="Completed lesson 14. 3 tasks remaining in module."
                />
                <ActivityItem
                  icon={Star}
                  iconBg="bg-[#983c00]"
                  title="Biology Achievement Unlocked"
                  time="Yesterday"
                  desc='Completed the "Master of Cells" track with a perfect score.'
                  isLast
                />
              </div>
            </div>
          </div>

          {/* Subject Mastery */}
          <section>
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Subject Mastery
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SubjectCard
                icon={Sigma}
                color="text-blue-700"
                bgColor="bg-blue-50"
                label="Mathematics"
                score="92%"
                progress="80%"
                chapters="4/5 Chapters Completed"
              />
              <SubjectCard
                icon={Languages}
                color="text-indigo-700"
                bgColor="bg-indigo-50"
                label="English"
                score="74%"
                progress="66%"
                chapters="12/18 Chapters Completed"
              />
              <SubjectCard
                icon={Zap}
                color="text-amber-700"
                bgColor="bg-amber-50"
                label="Physics"
                score="61%"
                progress="30%"
                chapters="3/10 Chapters Completed"
              />
              <SubjectCard
                icon={FlaskConical}
                color="text-emerald-700"
                bgColor="bg-emerald-50"
                label="Chemistry"
                score="88%"
                progress="87%"
                chapters="7/8 Chapters Completed"
              />
            </div>
          </section>

          {/* Topic Analysis + Mock Exam CTA */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8">
            {/* Topic Analysis */}
            <div className="lg:col-span-2 bg-slate-100 p-8 rounded-xl">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-6">
                Topic Analysis
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Strengths */}
                <div>
                  <h4 className="text-xs font-bold text-green-700 flex items-center gap-2 mb-4 uppercase">
                    <TrendingUp size={14} /> Strengths
                  </h4>
                  <ul className="space-y-3">
                    <TopicItem
                      label="Coordinate Geometry"
                      mastery="98% Mastery"
                      isStrength
                    />
                    <TopicItem
                      label="Cell Biology"
                      mastery="94% Mastery"
                      isStrength
                    />
                    <TopicItem
                      label="Grammar & Syntax"
                      mastery="89% Mastery"
                      isStrength
                    />
                  </ul>
                </div>
                {/* Needs Focus */}
                <div>
                  <h4 className="text-xs font-bold text-red-700 flex items-center gap-2 mb-4 uppercase">
                    <TrendingDown size={14} /> Needs Focus
                  </h4>
                  <ul className="space-y-3">
                    <TopicItem
                      label="Thermodynamics"
                      mastery="42% Mastery"
                      isStrength={false}
                    />
                    <TopicItem
                      label="Organic Chemistry"
                      mastery="55% Mastery"
                      isStrength={false}
                    />
                    <TopicItem
                      label="Calculus Basics"
                      mastery="58% Mastery"
                      isStrength={false}
                    />
                  </ul>
                </div>
              </div>
            </div>

            {/* Mock Exam CTA */}
            <div className="lg:col-span-1 bg-[#003f87] text-white p-8 rounded-xl flex flex-col justify-between overflow-hidden relative">
              {/* Decorative blob */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at top right, #60a5fa 0%, transparent 70%)",
                }}
              />
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">Ready to test?</h3>
                <p className="text-blue-200 text-sm mb-8 leading-relaxed">
                  Simulate a full-length JAMB exam with real questions from the
                  last 15 years.
                </p>
              </div>
              <button className="relative z-10 w-full py-4 bg-white text-blue-800 font-black rounded-xl hover:-translate-y-0.5 transition-transform active:scale-95 shadow-lg text-sm tracking-wide">
                LAUNCH MOCK EXAM
              </button>
            </div>
          </section>
        </div>
      </main>
    </DashboardLayout>
  );
}
