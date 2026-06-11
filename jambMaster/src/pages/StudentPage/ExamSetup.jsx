import { useState } from "react";
import {
  BookOpen,
  CheckCircle,
  Calculator,
  FlaskConical,
  Leaf,
  TrendingUp,
  Landmark,
  Rocket,
  Bell,
  Settings,
  Info,
  Atom,
} from "lucide-react";
import DashboardLayout from "../../../Layout/DashboardLayout";
import { useNavigate } from "react-router-dom";

const SUBJECTS = [
  {
    id: "mathematics",
    label: "Mathematics",
    description: "Algebra, Calculus, Geometry",
    icon: Calculator,
  },
  {
    id: "physics",
    label: "Physics",
    description: "Mechanics, Optics, Waves",
    icon: Atom,
  },
  {
    id: "chemistry",
    label: "Chemistry",
    description: "Organic, Inorganic, Physical",
    icon: FlaskConical,
  },
  {
    id: "biology",
    label: "Biology",
    description: "Genetics, Ecology, Botany",
    icon: Leaf,
  },
  {
    id: "economics",
    label: "Economics",
    description: "Macro, Micro, Finance",
    icon: TrendingUp,
  },
  {
    id: "government",
    label: "Government",
    description: "Political Systems, History",
    icon: Landmark,
  },
];

function SubjectCard({ subject, selected, onToggle, disabled }) {
  const Icon = subject.icon;
  return (
    <div
      onClick={() => (!disabled || selected ? onToggle(subject.id) : null)}
      className={`group relative rounded-xl border-2 p-6 cursor-pointer transition-all duration-300 shadow-sm select-none
        ${
          selected
            ? "border-blue-700 ring-4 ring-blue-700/10 bg-white"
            : disabled
              ? "border-transparent bg-white opacity-60 cursor-not-allowed"
              : "border-transparent hover:border-slate-300 bg-white hover:shadow-md"
        }`}
    >
      {selected && (
        <div className="absolute top-4 right-4 text-blue-700">
          <CheckCircle size={20} fill="currentColor" />
        </div>
      )}
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200
          ${
            selected
              ? "bg-blue-700 text-white"
              : "bg-slate-100 text-blue-700 group-hover:scale-110"
          }`}
      >
        <Icon size={22} />
      </div>
      <h4 className="text-lg font-bold mb-1 text-slate-900">{subject.label}</h4>
      <p className="text-sm text-slate-500">{subject.description}</p>
    </div>
  );
}

export default function ExamSetup() {
  const [selected, setSelected] = useState([]);
  const navigate = useNavigate();

  const MAX_SELECTION = 3;

  const toggleSubject = (id) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((s) => s !== id);
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, id];
    });
  };

  const allSubjects = [
    "English",
    ...selected.map((id) => SUBJECTS.find((s) => s.id === id)?.label),
  ];
  const isReady = selected.length === MAX_SELECTION;

  return (
    <DashboardLayout>
      <main className="flex-1 md:ml-64 px-6 md:px-12 py-10">
        <div className="min-h-screen bg-[#f7f9ff] font-sans text-slate-900 relative overflow-x-hidden">
          {/* Decorative blobs */}
          <div className="fixed top-0 right-0 -z-10 w-[500px] h-[500px] bg-blue-700/5 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="fixed bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2 pointer-events-none" />

          {/* Main Content */}
          <main className=" pb-52  max-w-5xl mx-auto min-h-screen">
            {/* Hero */}
            <section className="mb-12 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-blue-900 mb-4 leading-tight">
                Configure Your Mock Exam
              </h1>
              <p className="text-slate-500 text-lg max-w-2xl">
                Tailor your exam session to mirror the JAMB 2024 standard.
                Select your subjects to build your personalized exam
                environment.
              </p>
            </section>

            {/* Step 1 */}
            <section className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white text-xs font-bold">
                  1
                </span>
                <h2 className="text-xl font-bold tracking-tight">
                  Core Requirement
                </h2>
              </div>
              <div className="bg-blue-50 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between border-2 border-blue-700 ring-4 ring-blue-700/5">
                <div className="flex items-center gap-6 mb-4 md:mb-0">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-blue-700 shadow-sm">
                    <BookOpen size={30} fill="currentColor" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      English Language
                    </h3>
                    <p className="text-slate-500 font-medium uppercase tracking-widest text-xs mt-1">
                      Compulsory Core Subject
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-700 text-white rounded-full font-bold text-sm">
                  <CheckCircle size={16} fill="currentColor" />
                  REQUIRED
                </div>
              </div>
            </section>

            {/* Step 2 */}
            <section className="mb-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-700 text-white text-xs font-bold">
                    2
                  </span>
                  <h2 className="text-xl font-bold tracking-tight">
                    Choose 3 More Subjects
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 text-sm text-slate-500 bg-slate-100 px-4 py-2 rounded-full font-medium">
                  <Info size={16} />
                  Select exactly 3 more subjects to continue
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {SUBJECTS.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    selected={selected.includes(subject.id)}
                    onToggle={toggleSubject}
                    disabled={
                      !selected.includes(subject.id) &&
                      selected.length >= MAX_SELECTION
                    }
                  />
                ))}
              </div>
            </section>
          </main>

          {/* Bottom Launch Bar */}
          <div className="fixed bottom-0 left-0 right-0 p-6 z-40">
            <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex-1 flex flex-col gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">
                  Current Selection ({selected.length + 1}/4)
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-200">
                    English Language
                  </span>
                  {selected.map((id) => (
                    <span
                      key={id}
                      className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-200 cursor-pointer hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
                      onClick={() => toggleSubject(id)}
                      title="Click to remove"
                    >
                      {SUBJECTS.find((s) => s.id === id)?.label}
                    </span>
                  ))}
                  {Array.from({ length: MAX_SELECTION - selected.length }).map(
                    (_, i) => (
                      <div
                        key={i}
                        className="w-24 h-6 border-2 border-dashed border-slate-300 rounded-full animate-pulse"
                      />
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="text-right hidden lg:block">
                  <p className="text-xs text-slate-400 font-medium">
                    Estimated Time
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    2 Hours 30 Mins
                  </p>
                </div>

                {isReady ? (
                  <button
                    onClick={() => {
                      navigate("/practiceQuestions", {
                        state: { subjects: allSubjects },
                      });
                    }}
                    className="group relative px-10 py-4 bg-blue-700 text-white font-black text-lg rounded-xl flex items-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-blue-700/20 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <span className="relative z-10">Launch Your Mock Exam</span>
                    <Rocket
                      size={22}
                      className="relative z-10"
                      fill="currentColor"
                    />
                  </button>
                ) : (
                  <button
                    disabled
                    className="px-10 py-4 bg-slate-100 text-slate-400 font-black text-lg rounded-xl flex items-center gap-3 cursor-not-allowed"
                  >
                    <span>Launch Your Mock Exam</span>
                    <Rocket size={22} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
