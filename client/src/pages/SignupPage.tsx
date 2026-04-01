import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Eye, EyeOff, User, Mail, Lock, Sun, Moon, ArrowLeft, Users, Shield, BarChart3 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/context/UserContext";

const features = [
  {
    icon: Users,
    title: "Invite unlimited colleagues",
    description: "Integrate with guaranteed developer-friendly APIs or openly to choose a build-ready or low-code solution.",
  },
  {
    icon: BarChart3,
    title: "Ensure compliance",
    description: "Receive detailed insights on all your numbers in real-time, see where visitors are coming from.",
  },
  {
    icon: Shield,
    title: "Built-in security",
    description: "Keep your team members and customers in the loop by sharing your dashboard public.",
  },
];

export default function SignupPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { setUser } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return true;
  });
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const signupMutation = useMutation({
    mutationFn: async (data: typeof form) => {
      const res = await apiRequest("POST", "/api/auth/register", data);
      return res.json();
    },
    onSuccess: (data) => {
      setUser(data);
      toast({ title: "Account created!", description: `Welcome to SageVault, ${data.firstName}!` });
      navigate("/dashboard");
    },
    onError: async (err: any) => {
      let message = "Something went wrong. Please try again.";
      try {
        const body = await err.json?.();
        if (body?.message) message = body.message;
      } catch {}
      toast({ title: "Sign up failed", description: message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.username || !form.email || !form.password) {
      toast({ title: "Missing fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    if (form.password.length < 8) {
      toast({ title: "Password too short", description: "Password must be at least 8 characters.", variant: "destructive" });
      return;
    }
    signupMutation.mutate(form);
  };

  const inputClass = (isDark: boolean) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${
      isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"
    }`;

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? "bg-[#0d0d1a]" : "bg-gray-50"}`}>
      {/* Back to home + theme toggle */}
      <div className="w-full flex items-center justify-between px-6 pt-5">
        <button
          onClick={() => navigate("/")}
          className={`flex items-center gap-2 text-sm font-medium transition-colors duration-200 hover:opacity-80 ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>
        <button
          onClick={() => setIsDark((prev) => !prev)}
          className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:opacity-80 ${isDark ? "bg-[#ffffff15] text-white" : "bg-gray-200 text-gray-700"}`}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Main two-column layout */}
      <div className="flex flex-1 items-stretch">
        {/* Left column: features */}
        <div className={`hidden lg:flex flex-col justify-between w-[420px] flex-shrink-0 p-12 transition-colors duration-300 ${isDark ? "bg-transparent" : "bg-white border-r border-gray-100"}`}>
          <div>
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-10">
              <div className="w-8 h-8 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-sm">S</span>
              </div>
              <span className={`font-bold text-xl tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}>
                SageVault
              </span>
            </div>

            <h1 className={`text-4xl font-black mb-12 tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}>
              Sign Up
            </h1>

            {/* Feature list */}
            <div className="flex flex-col gap-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#3328bf20] rounded-xl flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-[#7c6ef5]" />
                  </div>
                  <div>
                    <p className={`font-bold text-base mb-1 transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}>
                      {feature.title}
                    </p>
                    <p className={`text-sm leading-relaxed transition-colors duration-300 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div
            className={`w-full max-w-[480px] rounded-2xl p-8 transition-colors duration-300 ${
              isDark
                ? "bg-[#1a1a2e] border border-[#ffffff10] shadow-2xl"
                : "bg-white border border-gray-200 shadow-xl"
            }`}
          >
            {/* Register with */}
            <p className={`text-center text-sm font-medium mb-4 transition-colors duration-300 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              Register with:
            </p>

            {/* Google button */}
            <button
              type="button"
              onClick={() => toast({ title: "Coming soon", description: "Google sign-in will be available soon." })}
              className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl border font-semibold text-sm transition-all duration-200 hover:opacity-90 hover:scale-[1.01] active:scale-[0.99] mb-4 ${
                isDark
                  ? "bg-[#ffffff08] border-[#ffffff20] text-white hover:bg-[#ffffff12]"
                  : "bg-white border-gray-200 text-gray-900 hover:bg-gray-50"
              }`}
              data-testid="button-google"
            >
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-4">
              <div className={`flex-1 h-px transition-colors duration-300 ${isDark ? "bg-[#ffffff15]" : "bg-gray-200"}`} />
              <span className={`text-xs transition-colors duration-300 ${isDark ? "text-gray-500" : "text-gray-400"}`}>Or</span>
              <div className={`flex-1 h-px transition-colors duration-300 ${isDark ? "bg-[#ffffff15]" : "bg-gray-200"}`} />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* First + Last Name */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    First Name
                  </label>
                  <div className={inputClass(isDark)}>
                    <User className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                    <input
                      type="text"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                      className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                      data-testid="input-first-name"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                    Last Name
                  </label>
                  <div className={inputClass(isDark)}>
                    <User className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                    <input
                      type="text"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                      className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                      data-testid="input-last-name"
                    />
                  </div>
                </div>
              </div>

              {/* Username */}
              <div className="flex flex-col gap-1.5">
                <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Username
                </label>
                <div className={inputClass(isDark)}>
                  <User className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                  <input
                    type="text"
                    placeholder="Username"
                    value={form.username}
                    onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                    className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                    data-testid="input-username"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Email
                </label>
                <div className={inputClass(isDark)}>
                  <Mail className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                  <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                    data-testid="input-email"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Password
                </label>
                <div className={inputClass(isDark)}>
                  <Lock className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                    className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                    data-testid="input-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className={`flex-shrink-0 transition-colors ${isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-600"}`}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className={`text-xs transition-colors duration-300 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                  Minimum length is 8 characters.
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={signupMutation.isPending}
                className="w-full py-3.5 bg-[#3328bf] hover:bg-[#2a20a8] text-white font-bold text-base rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#3328bf40] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed mt-1"
                data-testid="button-signup"
              >
                {signupMutation.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  "Sign Up"
                )}
              </button>

              {/* Terms */}
              <p className={`text-xs text-center leading-relaxed transition-colors duration-300 ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                By creating an account, you agree to the{" "}
                <button type="button" className="text-[#3328bf] dark:text-[#7c6ef5] font-medium underline hover:opacity-80 transition-opacity">
                  Terms of Service
                </button>
                . We'll occasionally send you account-related emails.
              </p>

              {/* Login link */}
              <p className={`text-center text-sm transition-colors duration-300 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-[#3328bf] dark:text-[#7c6ef5] font-semibold hover:opacity-80 transition-opacity"
                >
                  Login
                </button>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="w-full flex items-center justify-between px-8 pb-6">
        <div className="flex items-center gap-3">
          {["Terms", "Privacy", "Docs", "Helps"].map((item, i) => (
            <div key={item} className="flex items-center gap-3">
              {i > 0 && <span className={`text-xs ${isDark ? "text-gray-600" : "text-gray-400"}`}>·</span>}
              <button className={`text-sm transition-colors duration-200 hover:opacity-80 ${isDark ? "text-gray-500 hover:text-gray-300" : "text-gray-400 hover:text-gray-700"}`}>
                {item}
              </button>
            </div>
          ))}
        </div>
        <div className={`flex items-center gap-1.5 text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          English
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
