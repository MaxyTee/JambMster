// Lessons.jsx
import { useState } from "react";
import {
  BookOpen,
  Clock,
  Play,
  ChevronRight,
  CheckCircle,
  Lock,
  Search,
  Filter,
  Star,
  Users,
  ArrowLeft,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const LESSON_CATEGORIES = [
  { id: "all", label: "All Lessons" },
  { id: "mathematics", label: "Mathematics" },
  { id: "english", label: "English" },
  { id: "physics", label: "Physics" },
  { id: "biology", label: "Biology" },
  { id: "chemistry", label: "Chemistry" },
  { id: "economics", label: "Economics" },
];

const LESSONS = [
  {
    id: 1,
    title: "Algebra: Quadratic Equations",
    subject: "Mathematics",
    duration: "45 mins",
    level: "Intermediate",
    topics: 12,
    students: 3420,
    rating: 4.8,
    progress: 75,
    completed: false,
    icon: "📐",
  },
  {
    id: 2,
    title: "Essay Writing Masterclass",
    subject: "English",
    duration: "60 mins",
    level: "Advanced",
    topics: 8,
    students: 2850,
    rating: 4.9,
    progress: 100,
    completed: true,
    icon: "✍️",
  },
  {
    id: 3,
    title: "Mechanics: Motion & Forces",
    subject: "Physics",
    duration: "50 mins",
    level: "Intermediate",
    topics: 10,
    students: 2100,
    rating: 4.7,
    progress: 30,
    completed: false,
    icon: "⚡",
  },
  {
    id: 4,
    title: "Cell Biology & Genetics",
    subject: "Biology",
    duration: "55 mins",
    level: "Advanced",
    topics: 14,
    students: 1800,
    rating: 4.6,
    progress: 0,
    completed: false,
    icon: "🧬",
  },
  {
    id: 5,
    title: "Organic Chemistry Basics",
    subject: "Chemistry",
    duration: "40 mins",
    level: "Beginner",
    topics: 9,
    students: 1500,
    rating: 4.5,
    progress: 60,
    completed: false,
    icon: "⚗️",
  },
  {
    id: 6,
    title: "Supply & Demand Economics",
    subject: "Economics",
    duration: "35 mins",
    level: "Intermediate",
    topics: 7,
    students: 1200,
    rating: 4.4,
    progress: 45,
    completed: false,
    icon: "📊",
  },
];

export default function Lessons() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredLessons = LESSONS.filter((lesson) => {
    const matchesCategory =
      activeCategory === "all" ||
      lesson.subject.toLowerCase() === activeCategory;
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalProgress = Math.round(
    LESSONS.reduce((acc, lesson) => acc + lesson.progress, 0) / LESSONS.length,
  );
  const completedLessons = LESSONS.filter((l) => l.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 px-6 lg:px-10 py-4">
        <Header />
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-600 py-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="text-white">
              <div className="flex items-center gap-2 text-blue-200 text-sm mb-2">
                <BookOpen size={16} />
                <span>Lessons</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">
                Your Learning Path
              </h1>
              <p className="text-blue-100 mt-2 max-w-xl">
                Master JAMB subjects with structured, bite-sized lessons
              </p>
            </div>
            <div className="flex items-center gap-6 bg-white/10 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/20">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">
                  {totalProgress}%
                </p>
                <p className="text-xs text-blue-200">Overall Progress</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <p className="text-2xl font-bold text-white">
                  {completedLessons}/{LESSONS.length}
                </p>
                <p className="text-xs text-blue-200">Completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 lg:px-10 py-8 max-w-7xl mx-auto">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {LESSON_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search lessons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Lesson Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => (
            <div
              key={lesson.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200"
            >
              <div className="bg-gray-50 p-6 border-b border-gray-200">
                <div className="flex items-start justify-between">
                  <div className="text-4xl">{lesson.icon}</div>
                  {lesson.completed && (
                    <div className="bg-green-100 px-2 py-1 rounded-full text-green-700 text-xs font-semibold flex items-center gap-1">
                      <CheckCircle size={14} />
                      Completed
                    </div>
                  )}
                </div>
                <h3 className="text-gray-900 font-bold text-lg mt-4">
                  {lesson.title}
                </h3>
                <p className="text-gray-600 text-sm">{lesson.subject}</p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {lesson.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {lesson.students.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    {lesson.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-gray-600">{lesson.topics} Topics</span>
                  <span className="text-gray-600">{lesson.level}</span>
                </div>

                <div className="w-full h-2 bg-gray-200 rounded-full mb-4 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-1000"
                    style={{ width: `${lesson.progress}%` }}
                  />
                </div>

                <button className="w-full bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                  {lesson.completed
                    ? "Review Lesson"
                    : lesson.progress > 0
                      ? "Continue Learning"
                      : "Start Lesson"}
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
