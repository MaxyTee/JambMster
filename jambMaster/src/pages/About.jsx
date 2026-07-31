// About.jsx
import {
  Users,
  Award,
  Target,
  TrendingUp,
  BookOpen,
  Heart,
  Lightbulb,
  Shield,
  Globe,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const VALUES = [
  {
    icon: <Heart className="text-blue-600" size={24} />,
    title: "Passion for Education",
    desc: "We believe every student deserves access to quality education and the opportunity to succeed.",
  },
  {
    icon: <Lightbulb className="text-blue-600" size={24} />,
    title: "Innovation First",
    desc: "We leverage cutting-edge technology to create smarter, more effective learning experiences.",
  },
  {
    icon: <Shield className="text-blue-600" size={24} />,
    title: "Trust & Integrity",
    desc: "We're committed to providing accurate, reliable, and honest educational content.",
  },
  {
    icon: <Globe className="text-blue-600" size={24} />,
    title: "Global Community",
    desc: "Building a worldwide community of learners who support and inspire each other.",
  },
];

const TEAM = [
  { name: "Dr. Adebayo Ogunlade", role: "Founder & CEO", image: "👨‍🏫" },
  { name: "Prof. Chioma Eze", role: "Head of Curriculum", image: "👩‍🏫" },
  { name: "Mr. Tunde Bakare", role: "Lead Developer", image: "👨‍💻" },
  { name: "Ms. Ngozi Okonkwo", role: "Content Manager", image: "👩‍💼" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b mt-10 border-gray-200 px-6 lg:px-10 py-4">
        <Header />
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-600 py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About Academic Architect
          </h1>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            Building Africa's future, one student at a time. We're Nigeria's
            leading JAMB preparation platform helping over 100,000 students
            achieve their dreams.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="px-6 lg:px-10 py-16 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Target className="text-blue-600" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">
              Our Mission
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To democratize access to quality education and empower every
              Nigerian student to achieve their full potential through
              innovative technology.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center border-t-4 border-blue-600">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Award className="text-blue-600" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              To become Africa's most trusted educational technology platform,
              transforming the landscape of exam preparation across the
              continent.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="text-blue-600" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">
              Our Promise
            </h3>
            <p className="text-gray-600 leading-relaxed">
              To provide every student with the tools, resources, and support
              needed to excel in their examinations and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 lg:px-10 py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">100K+</p>
              <p className="text-sm text-gray-600 mt-1">Students</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">94%</p>
              <p className="text-sm text-gray-600 mt-1">Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">50+</p>
              <p className="text-sm text-gray-600 mt-1">Expert Educators</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">10K+</p>
              <p className="text-sm text-gray-600 mt-1">Practice Questions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 lg:px-10 py-16 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Values</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-3">{value.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{value.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="px-6 lg:px-10 py-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-3">
              Passionate educators dedicated to your success
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-gray-50 p-6 rounded-xl border border-gray-200 text-center"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h4 className="font-bold text-gray-900">{member.name}</h4>
                <p className="text-sm text-blue-600 font-semibold">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
