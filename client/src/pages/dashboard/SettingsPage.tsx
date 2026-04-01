import { useState } from "react";
import { Monitor, Smartphone, X } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const { toast } = useToast();
  const [twoFA, setTwoFA] = useState(true);
  const [biometric, setBiometric] = useState(false);
  const [language, setLanguage] = useState("English (US)");
  const [currency, setCurrency] = useState("USD ($)");
  const [timezone, setTimezone] = useState("Pacific Time (PT)");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: "", newPass: "", confirm: "" });

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";
  const textMuted = isDark ? "text-gray-400" : "text-gray-500";
  const inputCls = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`;
  const selectCls = `w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[#3328bf] cursor-pointer ${isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900"}`;

  const Toggle = ({ checked, onChange, testId }: { checked: boolean; onChange: (v: boolean) => void; testId?: string }) => (
    <button
      onClick={() => onChange(!checked)}
      className={`relative w-12 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${checked ? "bg-[#3328bf]" : isDark ? "bg-[#ffffff20]" : "bg-gray-300"}`}
      data-testid={testId}
    >
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200 ${checked ? "left-6" : "left-0.5"}`} />
    </button>
  );

  return (
    <DashboardLayout searchPlaceholder="Search settings...">
      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setShowPasswordModal(false)}>
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 ${isDark ? "bg-[#1a1a2e] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
            <div className="flex items-center justify-between mb-5">
              <h2 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Update Password</h2>
              <button onClick={() => setShowPasswordModal(false)} className={`w-8 h-8 flex items-center justify-center rounded-full ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`} data-testid="button-close-password">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); if (passwordForm.newPass !== passwordForm.confirm) { toast({ title: "Passwords don't match", variant: "destructive" }); return; } if (passwordForm.newPass.length < 8) { toast({ title: "Password too short", description: "Min 8 characters.", variant: "destructive" }); return; } toast({ title: "Password updated!" }); setShowPasswordModal(false); setPasswordForm({ current: "", newPass: "", confirm: "" }); }} className="flex flex-col gap-4">
              <div>
                <label className={`block text-xs font-semibold mb-1 ${textMuted}`}>Current Password</label>
                <input type="password" placeholder="••••••••" value={passwordForm.current} onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))} className={inputCls} required data-testid="input-current-password" />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1 ${textMuted}`}>New Password</label>
                <input type="password" placeholder="••••••••" value={passwordForm.newPass} onChange={(e) => setPasswordForm((f) => ({ ...f, newPass: e.target.value }))} className={inputCls} required data-testid="input-new-password" />
              </div>
              <div>
                <label className={`block text-xs font-semibold mb-1 ${textMuted}`}>Confirm New Password</label>
                <input type="password" placeholder="••••••••" value={passwordForm.confirm} onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))} className={inputCls} required data-testid="input-confirm-password" />
              </div>
              <div className="flex gap-3 mt-2">
                <button type="button" onClick={() => setShowPasswordModal(false)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`}>Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8]" data-testid="button-update-password-confirm">Update Password</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Account Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setShowDeleteModal(false)}>
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 ${isDark ? "bg-[#1a1a2e] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
            <h2 className={`text-xl font-bold mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>Delete Account</h2>
            <p className={`text-sm mb-6 ${textMuted}`}>This will permanently delete your account and all associated data. This action cannot be undone.</p>
            <div className="mb-4">
              <label className={`block text-xs font-semibold mb-1 ${textMuted}`}>Type DELETE to confirm</label>
              <input type="text" placeholder="DELETE" className={inputCls} data-testid="input-delete-confirm" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`} data-testid="button-cancel-delete">Cancel</button>
              <button onClick={() => { toast({ title: "Account deletion initiated", description: "You'll receive a confirmation email.", variant: "destructive" }); setShowDeleteModal(false); }} className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700" data-testid="button-confirm-delete">Delete Account</button>
            </div>
          </div>
        </div>
      )}

      <div className="p-6 space-y-6">
        <div>
          <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Settings</h1>
          <p className={`text-sm mt-0.5 ${textMuted}`}>Manage your personal information, security settings, and preferences.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left: Security */}
          <div className="lg:col-span-2 space-y-5">
            <div className={`rounded-2xl border p-6 ${cardBg}`}>
              <h2 className={`text-lg font-bold mb-5 ${isDark ? "text-white" : "text-gray-900"}`}>Security &amp; Authentication</h2>

              {/* 2FA */}
              <div className={`flex items-start justify-between pb-5 border-b ${isDark ? "border-[#ffffff08]" : "border-gray-100"}`}>
                <div>
                  <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Two-Factor Authentication (2FA)</p>
                  <p className={`text-xs mt-0.5 max-w-md ${textMuted}`}>Add an extra layer of security to your account by requiring an SMS or Authenticator code.</p>
                </div>
                <Toggle checked={twoFA} onChange={setTwoFA} testId="toggle-2fa" />
              </div>

              {/* Biometric */}
              <div className={`flex items-start justify-between py-5 border-b ${isDark ? "border-[#ffffff08]" : "border-gray-100"}`}>
                <div>
                  <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Biometric Login</p>
                  <p className={`text-xs mt-0.5 max-w-md ${textMuted}`}>Use Touch ID or Face ID to log in on supported mobile devices and browsers.</p>
                </div>
                <Toggle checked={biometric} onChange={setBiometric} testId="toggle-biometric" />
              </div>

              {/* Password */}
              <div className="flex items-center justify-between pt-5">
                <div>
                  <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Password</p>
                  <p className={`text-xs mt-0.5 ${textMuted}`}>Last changed 3 months ago</p>
                </div>
                <button onClick={() => setShowPasswordModal(true)} className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${isDark ? "border-[#ffffff20] text-gray-300 hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`} data-testid="button-update-password">
                  Update Password
                </button>
              </div>
            </div>

            {/* Active Devices */}
            <div className={`rounded-2xl border p-6 ${cardBg}`}>
              <h2 className={`text-lg font-bold mb-5 ${isDark ? "text-white" : "text-gray-900"}`}>Active Devices</h2>
              <div className="space-y-3">
                {[
                  { icon: Monitor, name: "MacBook Pro 16\"", sub: "San Francisco, CA • Safari • Active now", isCurrent: true },
                  { icon: Smartphone, name: "iPhone 13 Pro", sub: "San Francisco, CA • NovaBank App • 2 hours ago", isCurrent: false },
                ].map((device, i) => (
                  <div key={i} className={`flex items-center gap-4 p-4 rounded-xl border ${isDark ? "border-[#ffffff10]" : "border-gray-200"}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? "bg-[#ffffff08]" : "bg-gray-100"}`}>
                      <device.icon className={`w-5 h-5 ${isDark ? "text-gray-400" : "text-gray-600"}`} />
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{device.name}</p>
                      <p className={`text-xs ${textMuted}`}>{device.sub}</p>
                    </div>
                    {device.isCurrent ? (
                      <span className="text-xs font-semibold text-[#3328bf] bg-[#3328bf10] px-2.5 py-1 rounded-full">Current Session</span>
                    ) : (
                      <button className={`text-sm font-semibold ${isDark ? "text-gray-300 hover:text-white" : "text-gray-600 hover:text-gray-900"} transition-colors`} data-testid={`button-logout-device-${i}`}>Log out</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Preferences + Danger Zone */}
          <div className="space-y-5">
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <h2 className={`text-lg font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>Preferences</h2>
              <div className="space-y-4">
                {[
                  { label: "Language", value: language, setter: setLanguage, options: ["English (US)", "Spanish", "French", "German", "Portuguese"], testId: "select-language" },
                  { label: "Currency", value: currency, setter: setCurrency, options: ["USD ($)", "EUR (€)", "GBP (£)", "JPY (¥)", "NGN (₦)"], testId: "select-currency" },
                  { label: "Timezone", value: timezone, setter: setTimezone, options: ["Pacific Time (PT)", "Eastern Time (ET)", "Central Time (CT)", "Mountain Time (MT)", "UTC"], testId: "select-timezone" },
                ].map((pref, i) => (
                  <div key={i}>
                    <label className={`block text-xs font-semibold mb-1.5 ${textMuted}`}>{pref.label}</label>
                    <select value={pref.value} onChange={(e) => pref.setter(e.target.value)} className={selectCls} data-testid={pref.testId}>
                      {pref.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                ))}
                <button onClick={() => toast({ title: "Preferences saved!" })} className="w-full py-2.5 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors text-sm mt-2" data-testid="button-save-preferences">
                  Save Preferences
                </button>
              </div>
            </div>

            {/* Danger Zone */}
            <div className={`rounded-2xl border-2 border-red-400 p-5 ${isDark ? "bg-[#1a1a2e]" : "bg-white"}`}>
              <h2 className="text-lg font-bold text-red-500 mb-2">Danger Zone</h2>
              <p className={`text-sm mb-4 ${textMuted}`}>Permanently delete your account and all associated data. This action cannot be undone.</p>
              <button onClick={() => setShowDeleteModal(true)} className="w-full py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors" data-testid="button-delete-account">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
