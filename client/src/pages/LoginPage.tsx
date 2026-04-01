import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Eye, EyeOff, User, Lock, ArrowLeft, Sun, Moon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/context/UserContext";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { setUser } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return true;
  });
  const [form, setForm] = useState({ usernameOrEmail: "", password: "" });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const loginMutation = useMutation({
    mutationFn: async (data: { usernameOrEmail: string; password: string }) => {
      const res = await apiRequest("POST", "/api/auth/login", data);
      return res.json();
    },
    onSuccess: (data) => {
      setUser(data);
      toast({ title: "Welcome back!", description: `Logged in as ${data.username}` });
      navigate("/dashboard");
    },
    onError: async (err: any) => {
      let message = "Invalid credentials. Please try again.";
      try {
        const body = await err.json?.();
        if (body?.message) message = body.message;
      } catch {}
      toast({ title: "Login failed", description: message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.usernameOrEmail || !form.password) {
      toast({ title: "Missing fields", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    loginMutation.mutate(form);
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-between transition-colors duration-300 ${isDark ? "bg-[#0d0d1a]" : "bg-gray-50"}`}>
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

      {/* Main content */}
      <div className="flex flex-col items-center gap-8 w-full px-4 py-8">
        {/* Logo + title */}
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-2xl flex items-center justify-center shadow-lg shadow-[#3328bf40]">
            <span className="text-white font-black text-xl">S</span>
          </div>
          <h1 className={`text-3xl font-bold tracking-tight transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}>
            Login to SageVault
          </h1>
        </div>

        {/* Form card */}
        <div
          className={`w-full max-w-[420px] rounded-2xl p-8 transition-colors duration-300 ${
            isDark
              ? "bg-[#1a1a2e] border border-[#ffffff10] shadow-2xl"
              : "bg-white border border-gray-200 shadow-xl"
          }`}
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Username / Email */}
            <div className="flex flex-col gap-1.5">
              <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                Username or email
              </label>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`}>
                <User className={`w-4 h-4 flex-shrink-0 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
                <input
                  type="text"
                  placeholder="Username or email"
                  value={form.usernameOrEmail}
                  onChange={(e) => setForm((f) => ({ ...f, usernameOrEmail: e.target.value }))}
                  className={`flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500 ${isDark ? "text-white" : "text-gray-900"}`}
                  data-testid="input-username-email"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className={`text-sm font-medium transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {}}
                  className="text-sm text-[#3328bf] dark:text-[#7c6ef5] hover:opacity-80 transition-opacity font-medium"
                >
                  Forgot Password?
                </button>
              </div>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`}>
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
            </div>

            {/* Remember Me */}
            <label className="flex items-center gap-2.5 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="sr-only"
                  data-testid="checkbox-remember"
                />
                <div
                  onClick={() => setRememberMe((p) => !p)}
                  className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-all duration-200 ${
                    rememberMe
                      ? "bg-[#3328bf] border-[#3328bf]"
                      : isDark
                      ? "border-[#ffffff30] bg-transparent"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {rememberMe && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className={`text-sm transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
                Remember Me
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full py-3.5 bg-[#3328bf] hover:bg-[#2a20a8] text-white font-bold text-base rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#3328bf40] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
              data-testid="button-login"
            >
              {loginMutation.isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Logging in...
                </span>
              ) : (
                "Log In"
              )}
            </button>

            {/* Sign up link */}
            <p className={`text-center text-sm transition-colors duration-300 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              Do not have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="text-[#3328bf] dark:text-[#7c6ef5] font-semibold hover:opacity-80 transition-opacity"
              >
                Sign Up
              </button>
            </p>
          </form>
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
