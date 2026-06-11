import {
  BarChart2,
  BookOpen,
  FileQuestion,
  LayoutDashboard,
  Users,
  Menu,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const SIDEBAR_NAV = [
  {
    icon: <LayoutDashboard size={20} />,
    label: "Overview",
    path: "/dashboard",
  },
  {
    icon: <BookOpen size={20} />,
    label: "My Courses",
    path: "/lessonPage",
  },
  {
    icon: <FileQuestion size={20} />,
    label: "Mock Exams",
    path: "/examSetup",
  },
  {
    icon: <BarChart2 size={20} />,
    label: "Performance",
    path: "/performance",
  },
  {
    icon: <Users size={20} />,
    label: "Study Groups",
    path: "/study-groups",
  },
];

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white shadow-md p-2 rounded-lg"
      >
        <Menu size={22} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-white shadow-lg flex flex-col gap-2 p-4 pt-6 overflow-y-auto z-50 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:top-[72px] md:h-[calc(100vh-72px)] md:z-10`}
      >
        {/* Close button mobile */}
        <div className="flex justify-between items-center md:hidden mb-4">
          <h2 className="font-bold text-lg">Menu</h2>
          <button onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* User */}
        <div className="px-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#e3e9f0] overflow-hidden shrink-0">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdGZly92LYd43YIX4TdFl8zRxyYvF-VSkuFifd7LchxvB_BvA9wASTZATIrzu4nbleroSQTda8fjer1evP9MD4Z3OAp-mLkohRLFKr0WtqqRqVdg-e9vYRS29jz5UKNdeoBqSabHPK3IqNAuqEx9FOh2bybC0E6dSXkyPSXGskDnaS9jHAqNpbNNozBHqeAEYKCAXnCC6CSlvWP5u5oMyZhCExOqei08hk9wawnx_Whi9rdWkPJtP98Kz2J_qfp7NW68mcsSgJIxqB"
                alt="Scholar"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <p className="font-bold text-sm text-[#161c22]">
                Welcome, Scholar
              </p>
              <p className="text-xs text-slate-400">JAMB Prep Mode</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-1">
          {SIDEBAR_NAV.map(({ icon, label, path }) => (
            <NavLink
              key={label}
              to={path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-50 text-[#003f87] font-semibold"
                    : "text-slate-500 hover:bg-slate-100 hover:translate-x-1"
                }`
              }
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Callout */}
        <div className="mt-auto p-4 bg-[#0056b3] rounded-2xl text-white">
          <p className="text-[10px] font-black uppercase tracking-widest mb-1.5 text-blue-200">
            Next Mock Exam
          </p>

          <p className="text-sm font-medium mb-4 leading-snug">
            Mathematics & Physics
            <br />
            Saturday, 10:00 AM
          </p>

          <button className="w-full bg-white text-[#003f87] px-4 py-2 rounded-xl text-xs font-bold hover:scale-[1.02] active:scale-95 transition-transform">
            Start Practice
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
