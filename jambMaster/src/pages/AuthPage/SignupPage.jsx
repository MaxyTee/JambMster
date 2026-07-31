// import { useState } from "react";
import { Mail, Lock, Users, ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

// ─── Avatar Stack ─────────────────────────────────────────────────────────────
function AvatarStack() {
  const colors = ["bg-blue-300", "bg-indigo-300", "bg-sky-300"];
  const initials = ["A", "B", "C"];

  return (
    <div className="flex -space-x-3">
      {initials.map((init, i) => (
        <div
          key={i}
          className={`w-10 h-10 rounded-full border-2 border-[#003f87] ${colors[i]} flex items-center justify-center text-white font-bold text-sm`}
        >
          {init}
        </div>
      ))}
    </div>
  );
}

// ─── Input Field ──────────────────────────────────────────────────────────────// eslint-disable-next-line no-unused-vars
function TextInput({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-1">
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-5 py-4 rounded-xl bg-white border-0 ring-1 ring-slate-200"
      />
    </div>
  );
}

function SelectInput({ label, options, name, value, onChange }) {
  return (
    <div className="space-y-1.5">
      <label>{label}</label>

      <select name={name} value={value} onChange={onChange}>
        <option value="" disabled>
          Select your department
        </option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
// ─── Social Button ────────────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
function SocialButton({ icon: Icon, label }) {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-2 py-3 px-4 bg-[#eff4fc] hover:bg-[#e3e9f0] rounded-xl transition-all duration-200 group"
    >
      <Icon />
      <span className="text-sm font-semibold text-slate-500 group-hover:text-slate-800">
        {label}
      </span>
    </button>
  );
}

// ─── Main Signup Page ──────────────────────────────────────────────────────────
export default function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    department: "",
  });
  const navigate = useNavigate();
  const { signup, error } = useAuthStore();
  console.log("useAuthStore", useAuthStore);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    console.log(formData);
    try {
      // console.log(formData);
      // await signup(formData.email, formData.password, formData.fullName);
      // navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };
  //   const [remember, setRemember] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-[#f7f9ff]"
      style={{
        background:
          "linear-gradient(135deg, rgba(0,63,135,0.05) 0%, rgba(172,199,255,0.05) 100%)",
      }}
    >
      {/* Card */}
      <div className="w-full max-w-[1100px] grid md:grid-cols-2 bg-[#eff4fc] rounded-2xl overflow-hidden shadow-[0_32px_64px_rgba(22,28,34,0.06)]">
        {/* ── Branding Side ── */}
        <div className="hidden md:flex flex-col justify-between p-12 bg-[#003f87] relative overflow-hidden">
          {/* Decorative blobs */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white rounded-full blur-3xl opacity-10 pointer-events-none" />
          <div className="absolute bottom-12 left-12 w-48 h-48 bg-[#0056b3] rounded-full blur-2xl opacity-10 pointer-events-none" />

          <div className="relative z-10">
            <span className="text-3xl font-black tracking-tighter text-white">
              Lumina Academy
            </span>
            <h1 className="text-4xl font-bold text-[#bbd0ff] mt-12 leading-tight tracking-tight">
              Your Cognitive <br />
              Sanctuary Awaits.
            </h1>
            <p className="text-[#d7e2ff] mt-6 max-w-xs text-sm leading-relaxed opacity-90">
              Enter a workspace designed for high-performance learning and deep
              academic focus.
            </p>
          </div>

          <div className="relative z-10">
            <AvatarStack />
            <p className="text-xs uppercase tracking-widest text-[#acc7ff] font-semibold mt-4 flex items-center gap-2">
              <Users size={14} /> Joined by 10k+ Scholars
            </p>
          </div>
        </div>

        {/* ── Form Side ── */}
        <div className="bg-white p-8 md:p-8 flex flex-col justify-center">
          <form className="space-y-6" onSubmit={handleSignUp}>
            {/* Email */}
            <div className="lg:col-span-7">
              <div className="bg-white/70 backdrop-blur-xl p-8 md:p-10 rounded-xl border border-white/40">
                <div className="space-y-2 mb-8">
                  <h2 className="text-2xl font-bold text-slate-800">
                    The Fundamentals
                  </h2>
                  <p className="text-sm text-slate-500">
                    Let's start with who you are.
                  </p>
                </div>

                <div className="space-y-6">
                  <TextInput
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Alex Johnson"
                  />

                  <TextInput
                    label="Academic Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@university.edu"
                  />

                  <SelectInput
                    label="Department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    options={[
                      { value: "science", label: "Science" },
                      { value: "art", label: "Art" },
                      { value: "commercial", label: "Commercial" },
                    ]}
                  />

                  {/* {error && (
                    <p className="text-red-500 text-sm text-center">{error}</p>
                  )} */}

                  <div className="pt-4">
                    <button
                      onClick={() => navigate("/Login")}
                      type="button"
                      className="w-full bg-[#003f87] hover:bg-[#0070ea] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center gap-2 text-sm"
                    >
                      Next Step
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="mt-6 text-center">
                  <p className="text-sm text-slate-500">
                    Already have an account?
                    <NavLink
                      to={"/Login"}
                      className="ml-1 font-bold text-[#003f87] hover:underline transition-all"
                    >
                      Sign in for Lumina
                    </NavLink>
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-4">
                  <p className="text-[11px] text-center text-slate-400 leading-relaxed px-8">
                    By continuing, you agree to Academic Architect's Terms of
                    Service and Privacy Policy. We protect your data as
                    carefully as your grades.
                  </p>
                </div>
              </div>
            </div>
            {/* Sign Up */}
            <button
              type="submit"
              className="w-full py-4 bg-[#003f87] text-white font-bold rounded-xl text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-blue-900/10"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
