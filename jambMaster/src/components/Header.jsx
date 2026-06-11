import React from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "Home", active: false },
  { label: "Lessons", active: true },
  { label: "Practice Questions", active: false },
  { label: "Subjects", active: false },
  { label: "About", active: false },
];

const Header = () => {
  return (
    <div>
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
          <span className="md:text-2xl text-md font-black tracking-tighter text-[#003f87]">
            Academic Architect
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {NAV_LINKS.map(({ label, active }) => (
              <Link
                key={label}
                href="#"
                className={
                  active
                    ? "text-[#003f87] font-bold border-b-2 border-[#003f87] pb-0.5"
                    : "text-slate-500 hover:text-[#003f87] transition-colors"
                }
              >
                {label}
              </Link>
            ))}
          </div>
          <button className="bg-[#003f87] text-white md:px-5 px-2 py-2.5 rounded-xl md:text-sm text-xs font-semibold hover:bg-[#0056b3] active:scale-95 transition-all duration-200 shadow-sm">
            <Link to={"/lessonPage"}>Student Dashboard</Link>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;
