import {
  ArrowRight,
  BookOpen,
  HelpCircle,
  BarChart2,
  Users,
  Award,
  Target,
  MessageCircle,
  Menu,
  X,
  GraduationCap,
  Star,
  Play,
  ChevronRight,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const FEATURES = [
  {
    icon: <BookOpen size={24} />,
    title: "Quality Lessons",
    desc: "Bite-sized, curriculum-aligned notes that make complex topics easy to digest and remember.",
  },
  {
    icon: <HelpCircle size={24} />,
    title: "Expert Questions",
    desc: "Over 10,000+ past questions and simulations designed to mirror the actual JAMB environment.",
  },
  {
    icon: <BarChart2 size={24} />,
    title: "Progress Tracking",
    desc: "Personalized analytics that pinpoint your weaknesses and show exactly where to focus your study time.",
  },
];

const STATS = [
  { value: "50K+", label: "Active Students", icon: <Users size={20} /> },
  { value: "94%", label: "Success Rate", icon: <Award size={20} /> },
  { value: "12K+", label: "Mock Exams", icon: <Target size={20} /> },
  { value: "24/7", label: "Expert Support", icon: <MessageCircle size={20} /> },
];

const SUBJECTS = [
  { name: "Mathematics", icon: "📐" },
  { name: "English", icon: "📚" },
  { name: "Physics", icon: "⚡" },
  { name: "Biology", icon: "🧬" },
  { name: "Chemistry", icon: "⚗️" },
  { name: "Economics", icon: "📊" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* ── NAV ── */}
      <Header />

      {/* ── HERO ── */}
      <section className="pt-32 pb-20 px-6 lg:px-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold uppercase bg-blue-50 text-blue-600 rounded-full">
              Next-Gen JAMB Prep
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6">
              Prepare for JAMB
              <br />
              <span className="text-blue-600">the Smart Way</span>
            </h1>

            <p className="text-lg text-gray-600 max-w-xl mb-8 leading-relaxed">
              Master your exams with comprehensive lesson notes and timed
              practice questions designed for success.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/Login"
                className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                Start Learning
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/practice"
                className="bg-gray-200 text-gray-700 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Practice Questions
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-8">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-sm"
                  >
                    👨‍🎓
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  4.9/5 from 2,000+ students
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-4 border border-gray-200">
              <img
                src="https://i.pinimg.com/1200x/61/f6/b1/61f6b182b1d8d82b17288849e2c19007.jpg"
                alt="Students studying together"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-white px-5 py-3 rounded-xl shadow-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <TrendingUp className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Score Gain
                    </p>
                    <p className="text-xl font-bold text-blue-600">
                      +45 Points
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="px-6 lg:px-10 py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Why Choose Academic Architect?
            </h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow border border-gray-200"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-5">
                  <span className="text-blue-600">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="px-6 lg:px-10 py-16 max-w-7xl mx-auto">
        <div className="bg-blue-600 rounded-2xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="flex justify-center text-blue-200 mb-2">
                  {stat.icon}
                </div>
                <p className="text-4xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-blue-100 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SUBJECTS ── */}
      <section className="px-6 lg:px-10 py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Browse by Subject
              </h2>
              <p className="text-gray-600 mt-1">
                Focus on the subjects that matter most
              </p>
            </div>
            <Link
              to="/subjects"
              className="text-blue-600 font-semibold hover:underline flex items-center gap-1"
            >
              View all
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SUBJECTS.map((subject) => (
              <div
                key={subject.name}
                className="bg-gray-50 p-6 rounded-xl text-center hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200"
              >
                <div className="text-3xl mb-2">{subject.icon}</div>
                <p className="font-medium text-gray-900 text-sm">
                  {subject.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 lg:px-10 py-20 max-w-7xl mx-auto">
        <div className="bg-gray-900 rounded-2xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Ace Your JAMB?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join thousands of students already preparing smarter. Start your
            free trial today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/Login"
              className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              to="/about"
              className="bg-gray-700 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-100 border-t border-gray-200 py-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-blue-600" size={24} />
                <span className="text-lg font-bold text-gray-900">
                  AcademicArchitect
                </span>
              </div>
              <p className="text-sm text-gray-600">
                Excellence in JAMB Preparation
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link
                    to="/lessons"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Lessons
                  </Link>
                </li>
                <li>
                  <Link
                    to="/practice"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Practice
                  </Link>
                </li>
                <li>
                  <Link
                    to="/subjects"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Subjects
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <Link
                    to="/about"
                    className="hover:text-blue-600 transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-blue-600 transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-blue-600 transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600 transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-300 pt-6 text-center text-sm text-gray-600">
            <p>© 2026 Academic Architect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
