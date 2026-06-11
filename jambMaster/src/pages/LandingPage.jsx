import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  BookOpen,
  HelpCircle,
  BarChart2,
} from "lucide-react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Lessons", "Practice Questions", "Subjects", "About"];

const FEATURES = [
  {
    icon: <BookOpen size={28} />,
    title: "Quality Lessons",
    desc: "Bite-sized, curriculum-aligned notes that make complex topics easy to digest and remember.",
    highlight: false,
  },
  {
    icon: <HelpCircle size={28} />,
    title: "Expert Questions",
    desc: "Over 10,000+ past questions and simulations designed by top educators to mirror the actual JAMB environment.",
    highlight: true,
  },
  {
    icon: <BarChart2 size={28} />,
    title: "Progress Tracking",
    desc: "Personalized analytics that pinpoint your weaknesses and show exactly where to focus your study time.",
    highlight: false,
  },
];

const STATS = [
  { value: "50k+", label: "Active Students" },
  { value: "94%", label: "Success Rate" },
  { value: "12k+", label: "Mock Exams Taken" },
  { value: "24/7", label: "Expert Support" },
];

const SUBJECTS = [
  { letter: "M", name: "Mathematics" },
  { letter: "E", name: "English" },
  { letter: "P", name: "Physics" },
  { letter: "B", name: "Biology" },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f9ff] text-[#161c22] font-sans">
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
          <span className="text-2xl font-black tracking-tighter text-[#003f87]">
            Academic Architect
          </span>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="#"
              className="text-[#003f87] font-bold border-b-2 border-[#003f87] pb-0.5"
            >
              Home
            </a>
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href="#"
                className="text-slate-500 hover:text-[#003f87] transition-colors duration-200"
              >
                {l}
              </a>
            ))}
          </div>

          <button className="bg-[#003f87] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#0056b3] active:scale-95 transition-all duration-200 shadow-sm">
            <Link to={"/Login"}>Student Dashboard</Link>
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden pt-32 pb-24 lg:pb-36 px-6 lg:px-10 max-w-7xl mx-auto">
        {/* background blobs */}
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] bg-[#acc7ff]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-72 h-72 bg-[#d7e2ff]/30 rounded-full blur-3xl pointer-events-none" />

        <div className="grid lg:grid-cols-2 gap-14 items-center relative z-10">
          {/* left */}
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-[10px] font-black tracking-[0.18em] uppercase bg-[#d8e2ff] text-[#004493] rounded-full">
              Next-Gen JAMB Prep
            </span>

            <h1 className="text-5xl lg:text-[5.5rem] font-black tracking-tight leading-[1.05] text-[#161c22] mb-6">
              Prepare for JAMB
              <br />
              <span className="bg-gradient-to-r from-[#003f87] to-[#0059bb] bg-clip-text text-transparent">
                the Smart Way
              </span>
            </h1>

            <p className="text-lg text-[#424752] max-w-xl mb-10 leading-relaxed font-medium">
              Master your exams with comprehensive lesson notes and timed
              practice questions designed for success. Join thousands of
              scholars reaching their target scores.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#003f87] text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-[#0056b3] active:scale-95 transition-all duration-200 flex items-center gap-2 shadow-md shadow-[#003f87]/20">
                Start Learning
                <ArrowRight size={18} />
              </button>
              <button className="bg-[#e3e9f0] text-[#003f87] px-8 py-4 rounded-xl text-base font-bold hover:bg-[#dde3eb] active:scale-95 transition-all duration-200">
                Practice Questions
              </button>
            </div>
          </div>

          {/* right — image card */}
          <div className="relative">
            <div
              className={`relative z-10 bg-white p-4 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              } transition-opacity`}
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4Zr_zelcasJ-gvsIsEbUBQOA3cZSjtyPZE8_5KzS_SJ3qa7U27ZCIfCfUVJKAFYhX9QEhOCqRhyX14iroHdwh1aiw3gVDBsMwD885A2tPaFzCEAP4BOlz8fUGCHos16JEeyWEJPmjLyjU_icAIEaQC9qzL8NYUN5ZwSrsrVkESn9wyt2GIrKJRUBr3KQqJGPr4n8ZCirvXk7Z4do7BPYUQAnGoufdL7wGW6-doo-PVG7ZjMd4Zl7pD9bWf7V_8n844FA89yhnxmZ7"
                alt="Students studying"
                className="rounded-xl w-full aspect-[4/3] object-cover"
                onLoad={() => setImgLoaded(true)}
              />

              {/* floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white px-5 py-4 rounded-2xl shadow-xl flex items-center gap-4 border border-[#e3e9f0]">
                <div className="bg-[#d8e2ff] p-3 rounded-full">
                  <TrendingUp className="text-[#0059bb]" size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#727784] uppercase tracking-widest">
                    Avg Score Gain
                  </p>
                  <p className="text-2xl font-black text-[#003f87]">
                    +45 Points
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="px-6 lg:px-10 py-20 bg-[#eff4fc]/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-[#161c22] mb-4">
              Why Choose The Architect?
            </h2>
            <div className="h-1.5 w-24 bg-[#003f87] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map(({ icon, title, desc, highlight }) => (
              <div
                key={title}
                className={`bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow group ${
                  highlight ? "border-t-4 border-[#003f87]" : ""
                }`}
              >
                <div className="w-14 h-14 bg-[#eff4fc] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#003f87] transition-colors duration-300">
                  <span className="text-[#003f87] group-hover:text-white transition-colors duration-300">
                    {icon}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-[#424752] leading-relaxed text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="px-6 lg:px-10 py-16 max-w-7xl mx-auto">
        <div className="relative bg-[#0056b3] rounded-2xl p-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#003f87]/0 to-[#0070ea]/50 pointer-events-none" />
          <div className="relative z-10 flex flex-wrap justify-around gap-10 text-center text-white">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <p className="text-5xl font-black mb-2">{value}</p>
                <p className="text-[#bbd0ff] text-xs font-semibold uppercase tracking-[0.16em]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBJECTS ── */}
      <section className="px-6 lg:px-10 py-20 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-black text-[#161c22]">
              Browse by Subject
            </h2>
            <p className="text-[#424752] mt-1 text-sm">
              Focus your prep on the subjects that matter most to you.
            </p>
          </div>
          <button className="text-[#003f87] text-sm font-bold hover:underline flex items-center gap-1">
            View all subjects
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {SUBJECTS.map(({ letter, name }) => (
            <div
              key={name}
              className="bg-[#eff4fc] p-6 rounded-2xl flex items-center gap-4 hover:bg-[#e3e9f0] transition-colors cursor-pointer group"
            >
              <div className="w-11 h-11 bg-[#dde3eb] rounded-full flex items-center justify-center text-[#003f87] font-black text-lg shrink-0">
                {letter}
              </div>
              <span className="font-bold text-[#161c22] group-hover:translate-x-1 transition-transform duration-200">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-100 py-12 px-6 lg:px-10 mt-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-base font-bold text-slate-400 mb-3">
              Academic Architect
            </p>
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-3">
              © 2024 The Academic Architect. Excellence in JAMB Preparation.
            </p>
            <p className="text-xs uppercase tracking-widest text-[#003f87] italic font-medium">
              Success is a series of small wins.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 md:justify-end">
            {["Privacy Policy", "Terms of Service", "Contact Support"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs uppercase tracking-widest text-slate-400 hover:text-[#003f87] transition-colors"
                >
                  {l}
                </a>
              ),
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
