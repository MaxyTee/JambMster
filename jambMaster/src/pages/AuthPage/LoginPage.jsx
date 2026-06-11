import { useState } from "react";
import { Mail, Lock, Users } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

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

// ─── Input Field ──────────────────────────────────────────────────────────────
// eslint-disable-next-line no-unused-vars
function InputField({ id, label, type, placeholder, icon: Icon, rightSlot }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <label
          htmlFor={id}
          className="block text-xs font-bold text-slate-500 uppercase tracking-wider"
        >
          {label}
        </label>
        {rightSlot}
      </div>
      <div className="relative">
        <Icon
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-4 bg-[#eff4fc] border-none rounded-xl text-slate-800 focus:ring-2 focus:ring-blue-300 focus:bg-white transition-all duration-200 outline-none placeholder:text-slate-400 text-sm"
        />
      </div>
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

// ─── Main Login Page ──────────────────────────────────────────────────────────
export default function LoginPage() {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);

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
        <div className="bg-white p-8 md:p-16 flex flex-col justify-center">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight mb-2">
              Welcome Back
            </h2>
            <p className="text-slate-500 text-sm">
              Please enter your details to access your dashboard.
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {/* Email */}
            <InputField
              id="email"
              label="Email Address"
              type="email"
              placeholder="name@lumina.edu"
              icon={Mail}
            />

            {/* Password */}
            <InputField
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={Lock}
              rightSlot={
                <a
                  href="#"
                  className="text-xs font-bold text-[#003f87] hover:text-[#0070ea] transition-colors"
                >
                  Forgot Password?
                </a>
              }
            />

            {/* Remember Me */}
            <div className="flex items-center gap-3">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-[#003f87] focus:ring-[#003f87] cursor-pointer bg-[#eff4fc]"
              />
              <label
                htmlFor="remember"
                className="text-sm text-slate-500 cursor-pointer select-none"
              >
                Remember me for 30 days
              </label>
            </div>

            {/* Sign In */}
            <button
              onClick={() => navigate("/dashboard")}
              type="submit"
              className="w-full py-4 bg-[#003f87] text-white font-bold rounded-xl text-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-blue-900/10"
            >
              Sign In
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <NavLink
                to={"/Sign"}
                className="ml-1 font-bold text-[#003f87] hover:underline transition-all"
              >
                Sign up for Lumina
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
