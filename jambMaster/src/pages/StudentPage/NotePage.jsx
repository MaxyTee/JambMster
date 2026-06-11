import {
  LayoutDashboard,
  BookOpen,
  FileQuestion,
  BarChart2,
  Users,
  ChevronRight,
  Bookmark,
  Zap,
  Brain,
  CheckCircle2,
  FunctionSquare,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import Footer from "../../components/Footer";
import DashboardLayout from "../../../Layout/DashboardLayout";

// ── Data ─────────────────────────────────────────────────────────────────────

const OBJECTIVES = [
  "Define magnetic flux and density.",
  "Understand Lenz's Law of induction.",
  "Analyze PN junction behavior.",
  "Identify semiconductor applications.",
];

const FORMULAS = [
  { label: "Magnetic Flux (Φ):", formula: "Φ = B · A · cos(θ)" },
  { label: "Lorentz Force (F):", formula: "F = q(v × B)" },
  { label: "Induced EMF (ε):", formula: "ε = -N(dΦ/dt)" },
];

const INDUCTION_CARDS = [
  {
    title: "Faraday's Insight",
    body: "Motion between a conductor and a magnetic field creates potential difference. This transforms mechanical energy into electrical energy.",
  },
  {
    title: "Eddy Currents",
    body: "Loops of electrical current induced within conductors by a changing magnetic field, often causing heat loss in transformers.",
  },
];

const SEMICONDUCTORS = [
  {
    letter: "N",
    title: "N-type Semiconductors",
    body: "Doped with pentavalent elements (e.g., Phosphorus) to provide extra free electrons as charge carriers.",
    bg: "bg-[#eff4fc]",
  },
  {
    letter: "P",
    title: "P-type Semiconductors",
    body: "Doped with trivalent elements (e.g., Boron) to create 'holes' which act as positive charge carriers.",
    bg: "bg-[#f7f9ff]",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function ElectronicsLesson() {
  return (
    <DashboardLayout>
      {/* ── MAIN ── */}
      <main className="flex-1 md:ml-64 px-6 md:px-12 py-10">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb + Header */}
          <header className="mb-12">
            <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-4 font-medium">
              <span>Physics</span>
              <ChevronRight size={14} />
              <span>Electricity &amp; Magnetism</span>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-[#161c22] mb-4 leading-tight">
                  Electronics &amp; Magnetism
                </h1>
                <p className="text-lg text-[#424752] max-w-2xl leading-relaxed">
                  Master the fundamental principles of electromagnetism, from
                  magnetic fields to the internal workings of modern electronic
                  components.
                </p>
              </div>
              <button className="flex items-center gap-2 p-3 bg-white shadow-sm rounded-xl hover:bg-[#eff4fc] transition-colors group shrink-0">
                <Bookmark
                  size={20}
                  className="text-[#003f87] group-hover:scale-110 transition-transform"
                />
                <span className="text-xs font-bold uppercase tracking-wider text-[#424752]">
                  Save last read
                </span>
              </button>
            </div>
          </header>

          {/* Hero Image */}
          <div className="relative w-full h-[360px] rounded-2xl overflow-hidden mb-12 shadow-sm">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPCdb8hBkF_QBN7nG1UscCX8UDlWIH1WVEG6FNGni5HTkAhpp5EQi9foWWDiSGBqOJH34tipTdx0oWC6otvsnxIOdlQP8sGRn8deqEZgXQxrNKfpvvg4BGJ-mnGOD_zLM5M0hx3cuOBOXlh7JbIOHL8lZ8aFaZ7CVq2KhlhhOPLXhXqvIkPijgQlgjYx8VBX4EJTF9nKXapBI_Sc65FptgGwMdUueM16LxNn6ySrIidBgDKOVg-xrt1zBtO52Y3-Ne0XfnrgvIujNh"
              alt="Circuit board with magnetic field patterns"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="text-white">
                <span className="px-3 py-1 bg-[#003f87] rounded-full text-[10px] font-black uppercase tracking-widest mb-2 inline-block">
                  Featured Lesson
                </span>
                <h2 className="text-2xl font-bold">The Interplay of Forces</h2>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10">
            {/* Learning Objectives */}
            <div className="bg-[#eff4fc] p-8 rounded-2xl relative overflow-hidden">
              <Zap
                size={120}
                className="absolute top-4 right-4 text-[#003f87]/10"
                strokeWidth={1}
              />
              <h3 className="text-2xl font-bold text-[#003f87] mb-6 flex items-center gap-2">
                <Brain size={22} />
                Learning Objectives
              </h3>
              <ul className="grid md:grid-cols-2 gap-4">
                {OBJECTIVES.map((obj) => (
                  <li
                    key={obj}
                    className="flex gap-3 text-[#424752] leading-relaxed font-medium text-sm"
                  >
                    <CheckCircle2
                      size={20}
                      className="text-[#003f87] shrink-0 mt-0.5"
                    />
                    {obj}
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 1 */}
            <div>
              <h2 className="text-3xl font-bold text-[#161c22] mb-5">
                1. Magnetic Fields and Flux
              </h2>
              <p className="text-lg text-[#424752] leading-loose mb-8">
                The region around a magnet where its influence is felt is called
                the magnetic field. In physics, we represent this through
                magnetic field lines which always flow from the North pole to
                the South pole. The density of these lines, known as{" "}
                <strong className="text-[#161c22]">
                  Magnetic Flux Density (B)
                </strong>
                , determines the strength of the field at any given point.
              </p>

              {/* Formula Box */}
              <div className="bg-[#0056b3] p-8 rounded-2xl mb-10 border-l-8 border-[#003f87] shadow-sm">
                <div className="flex items-center gap-3 mb-5 text-white">
                  <FunctionSquare size={28} />
                  <h4 className="text-xl font-bold tracking-tight">
                    Key Formulas
                  </h4>
                </div>
                <div className="space-y-3 font-mono text-sm text-white">
                  {FORMULAS.map(({ label, formula }) => (
                    <div
                      key={label}
                      className="bg-white/10 px-5 py-4 rounded-xl flex justify-between items-center"
                    >
                      <span className="text-blue-200">{label}</span>
                      <span className="font-bold">{formula}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-3xl font-bold text-[#161c22] mb-5">
                2. Electromagnetic Induction
              </h2>
              <p className="text-lg text-[#424752] leading-loose mb-8">
                Michael Faraday discovered that a changing magnetic field
                through a loop of wire induces an electric current. This is the
                bedrock of modern power generation. However,{" "}
                <strong className="text-[#161c22]">Lenz's Law</strong> dictates
                that the direction of this induced current will always oppose
                the change in flux that created it—a perfect example of nature's
                tendency toward equilibrium.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {INDUCTION_CARDS.map(({ title, body }) => (
                  <div
                    key={title}
                    className="bg-white p-6 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
                  >
                    <h5 className="font-bold text-[#003f87] mb-3">{title}</h5>
                    <p className="text-sm text-[#424752] leading-relaxed">
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-3xl font-bold text-[#161c22] mb-5">
                3. Semiconductor Electronics
              </h2>
              <p className="text-lg text-[#424752] leading-loose mb-6">
                Moving from macroscopic magnetism to microscopic electronics, we
                examine semiconductors like Silicon. Unlike conductors or
                insulators, semiconductors can have their conductivity precisely
                controlled by adding impurities (doping).
              </p>

              <ul className="space-y-4 mb-12">
                {SEMICONDUCTORS.map(({ letter, title, body, bg }) => (
                  <li
                    key={letter}
                    className={`${bg} p-5 rounded-2xl flex gap-4 items-start`}
                  >
                    <div className="w-12 h-12 bg-[#e3e9f0] rounded-full flex items-center justify-center shrink-0">
                      <span className="text-[#003f87] font-black text-lg">
                        {letter}
                      </span>
                    </div>
                    <div>
                      <h6 className="font-bold mb-1 text-[#161c22]">{title}</h6>
                      <p className="text-sm text-[#424752] leading-relaxed">
                        {body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Prev / Next nav */}
          <div className="mt-16 flex justify-between items-center border-t-2 border-slate-100 pt-8 gap-4 flex-wrap">
            <a
              href="#"
              className="flex items-center gap-3 px-6 py-3 bg-[#eff4fc] text-[#161c22] rounded-xl font-bold text-sm hover:-translate-x-1 transition-transform"
            >
              <ArrowLeft size={18} />
              Previous Topic: Electrostatics
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-6 py-3 bg-[#003f87] text-white rounded-xl font-bold text-sm hover:translate-x-1 transition-transform"
            >
              Next Topic: Atomic Physics
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
