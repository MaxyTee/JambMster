import { useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  FileQuestion,
  BarChart2,
  Users,
  Zap,
  FlaskConical,
  Leaf,
  Calculator,
  BookMarked,
  Landmark,
  Church,
  MoonStar,
  TrendingUp,
  Store,
  Wallet,
  Star,
  Search,
  ArrowRight,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import { useNavigate } from "react-router-dom";
import Footer from "../../components/Footer";
import DashboardLayout from "../../../Layout/DashboardLayout";

// ── Data ────────────────────────────────────────────────────────────────────

const SCIENCE = [
  {
    icon: <Zap size={22} />,
    title: "Physics",
    desc: "Mechanics, Waves, Electricity, and Modern Physics modules.",
  },
  {
    icon: <FlaskConical size={22} />,
    title: "Chemistry",
    desc: "Inorganic, Organic, and Physical Chemistry fundamentals.",
  },
  {
    icon: <Leaf size={22} />,
    title: "Biology",
    desc: "Cell Biology, Genetics, and Ecological systems study.",
  },
  {
    icon: <Calculator size={22} />,
    title: "Mathematics",
    desc: "Algebra, Calculus, Geometry, and Statistics Mastery.",
  },
];

const ARTS = [
  {
    icon: <BookMarked size={22} />,
    title: "Literature",
    desc: "Critical analysis of Prose, Drama, and Poetry texts.",
  },
  {
    icon: <Landmark size={22} />,
    title: "Government",
    desc: "Political systems, Constitution, and Local Governance.",
  },
  {
    icon: <Church size={22} />,
    title: "CRK",
    desc: "Biblical histories, teachings, and ethical foundations.",
  },
  {
    icon: <MoonStar size={22} />,
    title: "IRK",
    desc: "Quranic studies, Hadith, and Islamic jurisprudence.",
  },
];

const COMMERCIAL = [
  {
    icon: <TrendingUp size={28} />,
    title: "Economics",
    desc: "Micro and Macro economics theories applied to real-world scenarios.",
  },
  {
    icon: <Store size={28} />,
    title: "Commerce",
    desc: "Trade, Insurance, Banking, and Global business operations.",
  },
  {
    icon: <Wallet size={28} />,
    title: "Accounting",
    desc: "Principles of double entry, ledger accounting, and financial reports.",
  },
];

// ── Sub-components ───────────────────────────────────────────────────────────

function SectionDivider({ icon, label, color = "text-[#003f87]" }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="h-px flex-1 bg-[#e3e9f0]" />
      <h3
        className={`text-xs font-black uppercase tracking-[0.18em] ${color} flex items-center gap-2`}
      >
        {icon}
        {label}
      </h3>
      <div className="h-px flex-1 bg-[#e3e9f0]" />
    </div>
  );
}

function SubjectCard({ icon, title, desc, accentBg, accentText, btnColor }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white p-6 rounded-2xl group hover:bg-[#eff4fc] transition-colors">
      <div
        className={`w-12 h-12 rounded-full ${accentBg} flex items-center justify-center mb-5 ${accentText}`}
      >
        {icon}
      </div>
      <h4 className="text-lg font-bold mb-2">{title}</h4>
      <p className="text-sm text-[#424752] mb-5 leading-relaxed">{desc}</p>
      <button
        onClick={() => navigate("/notePage")}
        className={`flex items-center gap-2 ${btnColor} font-bold text-sm group-hover:gap-3 transition-all duration-200`}
      >
        View Topics <ArrowRight size={14} />
      </button>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function LessonsPage() {
  const [search, setSearch] = useState("");

  return (
    <DashboardLayout>
      {/* ── MAIN ── */}
      <main className="flex-1 md:ml-64 px-6 md:px-12 py-10">
        <div className="max-w-7xl mx-auto">
          {/* Header + Search */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#161c22] mb-3">
                Lessons Library
              </h1>
              <p className="text-lg text-[#424752] max-w-xl leading-relaxed">
                Master your JAMB curriculum with curated lessons across all
                subject pillars.
              </p>
            </div>
            <div className="relative w-full md:w-80 shrink-0">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#727784]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subject or topic..."
                className="w-full bg-white ring-1 ring-[#c2c6d4] rounded-xl pl-11 pr-4 py-3.5 text-sm focus:ring-2 focus:ring-[#003f87] outline-none transition-all placeholder:text-[#727784]"
              />
            </div>
          </div>

          {/* Hero Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-[#0056b3] p-10 md:p-12 mb-16">
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA47wU4aVHlk8DCeNb7C9YfO2cUlL5aMQMKngxsUGGWzhT_Ox03IwiSUxFaU1ggTEobuN5srEEgIh6F4NxZxwjyQVbymYbk8lpQTizlMUSU1BBI-s3hY6KJBCWeirPkkNqicv5--hpD4w5NuTP0pm_V0mrspCAOwvhHX8wSy4j6trjoDir4SWRATcDW9Aih0G1UEJ4elbz3_5a1Jhmnqr7R_irGExLgDKN6z-QMNB9MEXOo-MKd60jyXd7D6qGJsez1BrZ3v4hwEpy7')",
              }}
            />
            <div className="relative z-10 max-w-lg">
              <span className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-widest mb-4">
                New Content
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3 leading-snug">
                Literature in English: 2024 Recommended Texts
              </h2>
              <p className="text-blue-200 mb-6 text-sm leading-relaxed">
                Comprehensive analysis of the newly added prose and drama for
                the upcoming examination cycle.
              </p>
              <button className="bg-white text-[#003f87] px-7 py-3 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-transform">
                Access Guide
              </button>
            </div>
          </div>

          {/* ── SUBJECTS ── */}
          <div className="space-y-16">
            {/* Science */}
            <div>
              <SectionDivider
                icon={<FlaskConical size={13} />}
                label="Science Class"
                color="text-[#003f87]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SCIENCE.map((s) => (
                  <SubjectCard
                    key={s.title}
                    {...s}
                    accentBg="bg-[#eff4fc]"
                    accentText="text-[#003f87]"
                    btnColor="text-[#003f87]"
                  />
                ))}
              </div>
            </div>

            {/* Arts */}
            <div>
              <SectionDivider
                icon={<Star size={13} />}
                label="Art Class"
                color="text-[#722b00]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ARTS.map((s) => (
                  <SubjectCard
                    key={s.title}
                    {...s}
                    accentBg="bg-[#ffdbcc]"
                    accentText="text-[#722b00]"
                    btnColor="text-[#722b00]"
                  />
                ))}
              </div>
            </div>

            {/* Commercial */}
            <div>
              <SectionDivider
                icon={<TrendingUp size={13} />}
                label="Commercial Class"
                color="text-[#004493]"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {COMMERCIAL.map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className="bg-white p-8 rounded-2xl border-l-4 border-[#0059bb] hover:shadow-md transition-shadow"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#d8e2ff] flex items-center justify-center mb-5 text-[#0059bb]">
                      {icon}
                    </div>
                    <h4 className="text-2xl font-bold mb-3">{title}</h4>
                    <p className="text-[#424752] mb-7 leading-relaxed text-sm">
                      {desc}
                    </p>
                    <button className="w-full bg-[#0070ea] text-white py-3 rounded-xl font-bold text-sm hover:opacity-90 active:scale-95 transition-all">
                      View Topics
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* General */}
            <div>
              <SectionDivider
                icon={<Star size={13} />}
                label="General Subjects"
                color="text-[#424752]"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Mathematics",
                    sub: "Mandatory for Science and Commercial pillars.",
                    Icon: Calculator,
                  },
                  {
                    title: "English",
                    sub: "Compulsory subject for all JAMB candidates.",
                    Icon: BookOpen,
                  },
                  // eslint-disable-next-line no-unused-vars
                ].map(({ title, sub, Icon }) => (
                  <div
                    key={title}
                    className="bg-[#e3e9f0]/50 p-10 rounded-2xl flex items-center justify-between group overflow-hidden relative"
                  >
                    <div className="relative z-10">
                      <h4 className="text-3xl font-black text-[#161c22] mb-2">
                        {title}
                      </h4>
                      <p className="text-[#424752] mb-6 font-medium text-sm">
                        {sub}
                      </p>
                      <button className="bg-[#003f87] text-white px-7 py-3 rounded-xl font-bold text-sm hover:scale-105 active:scale-95 transition-transform">
                        Get Started
                      </button>
                    </div>
                    <Icon
                      size={120}
                      className="absolute -right-4 -bottom-4 text-[#003f87]/10 group-hover:scale-110 transition-transform duration-300"
                      strokeWidth={1}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
}
