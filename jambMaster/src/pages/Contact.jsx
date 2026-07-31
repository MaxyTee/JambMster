// Contact.jsx
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Send,
  CheckCircle,
  Clock,
  Users,
  Globe,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

const CONTACT_INFO = [
  {
    icon: <Mail className="text-blue-600" size={24} />,
    title: "Email",
    details: "support@academicarchitect.com",
    action: "mailto:support@academicarchitect.com",
  },
  {
    icon: <Phone className="text-blue-600" size={24} />,
    title: "Phone",
    details: "+234 800 123 4567",
    action: "tel:+2348001234567",
  },
  {
    icon: <MapPin className="text-blue-600" size={24} />,
    title: "Address",
    details: "Lagos, Nigeria",
    action: "#",
  },
  {
    icon: <MessageCircle className="text-blue-600" size={24} />,
    title: "Live Chat",
    details: "Available 24/7",
    action: "#",
  },
];

const FAQS = [
  {
    q: "How do I create an account?",
    a: "Click the 'Get Started' button on the homepage and follow the registration process. It takes less than 2 minutes!",
  },
  {
    q: "Is there a free trial?",
    a: "Yes! We offer a 7-day free trial with full access to all features. No credit card required.",
  },
  {
    q: "How are the lessons structured?",
    a: "All lessons are bite-sized, aligned with the JAMB curriculum, and include practice questions and downloadable resources.",
  },
  {
    q: "What support do you offer?",
    a: "We provide 24/7 customer support, access to expert tutors, and a community forum for peer learning.",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen  bg-gray-50 text-gray-900">
      {/* Navigation */}
      <nav className="bg-white border-b mt-10 border-gray-200 px-6 lg:px-10 py-4">
        <Header />
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-600 py-12 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out and we'll get back to
            you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="px-6 lg:px-10 py-8 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-6">
          {CONTACT_INFO.map((item) => (
            <a
              key={item.title}
              href={item.action}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 text-center border border-gray-200 hover:-translate-y-1"
            >
              <div className="flex justify-center mb-3">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.details}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="px-6 lg:px-10 py-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h2>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 p-6 rounded-xl text-center">
                <CheckCircle
                  className="text-green-500 mx-auto mb-3"
                  size={48}
                />
                <h3 className="text-xl font-bold text-green-700 mb-2">
                  Message Sent!
                </h3>
                <p className="text-green-600">
                  Thank you for reaching out. We'll get back to you within 24
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="What's this about?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Tell us how we can help..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>

          {/* Right Side */}
          <div className="space-y-6">
            {/* FAQ */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <details key={idx} className="group">
                    <summary className="cursor-pointer font-semibold text-gray-900 hover:text-blue-600 transition-colors flex items-center justify-between">
                      {faq.q}
                      <span className="text-blue-600 group-open:rotate-180 transition-transform">
                        ▼
                      </span>
                    </summary>
                    <p className="text-gray-600 text-sm mt-2 pl-4 border-l-2 border-blue-200">
                      {faq.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-blue-600 p-8 rounded-xl text-white">
              <h3 className="text-xl font-bold mb-4">Why Connect With Us?</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Clock size={20} className="text-blue-200" />
                  <span>24/7 Support Available</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={20} className="text-blue-200" />
                  <span>1,000+ Students Helped Daily</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe size={20} className="text-blue-200" />
                  <span>Community of 100K+ Learners</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={20} className="text-blue-200" />
                  <span>Avg. Response Time: 2 Hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
