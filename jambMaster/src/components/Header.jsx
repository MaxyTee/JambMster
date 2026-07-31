import React from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Lessons", "Practice", "Subjects", "About", "Contact"];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-10 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Jamb
              <span className="text-blue-600">
                <em>Master</em>
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm">
            {["Home", ...NAV_LINKS].map((l, i) => (
              <Link
                key={l}
                to={i === 0 ? "/" : `/${l.toLowerCase()}`}
                className={`text-gray-600 hover:text-blue-600 transition-colors ${
                  i === 0 ? "text-blue-600 font-semibold" : ""
                }`}
              >
                {l}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/Login"
              className="hidden sm:inline-block text-sm text-gray-600 hover:text-blue-600 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/Login"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 px-6 py-4 space-y-3">
            {["Home", ...NAV_LINKS].map((l, i) => (
              <Link
                key={l}
                to={i === 0 ? "/" : `/${l.toLowerCase()}`}
                className={`block py-2 text-sm ${
                  i === 0 ? "text-blue-600 font-semibold" : "text-gray-600"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {l}
              </Link>
            ))}
            <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
              <Link to="/Login" className="text-sm text-gray-600 py-2">
                Sign In
              </Link>
              <Link
                to="/Login"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-semibold text-center"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Header;
