import { useState } from "react";
import { Camera, CheckCircle } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { user } = useUser();
  const { toast } = useToast();
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    firstName: user?.firstName || "Godgift",
    lastName: user?.lastName || "Aroh",
    email: user?.email || "godgiftaroh@example.com",
    phone: "+234 812 345 679",
    address: "Bayelsa State",
    city: "Yenagoa",
    postalCode: "KY 39495",
  });

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] transition-all ${isDark ? "bg-[#ffffff05] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900"}`;
  const labelCls = `block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`;
  const textMuted = isDark ? "text-gray-400" : "text-gray-500";

  const displayName = form.firstName && form.lastName ? `${form.firstName} ${form.lastName}` : user?.username || "Godgift Aroh";
  const initials = displayName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    toast({ title: "Profile updated!", description: "Your changes have been saved." });
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <DashboardLayout searchPlaceholder="Search...">
      <div className="p-6 space-y-6">
        <div>
          <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Profile</h1>
          <p className={`text-sm mt-0.5 ${textMuted}`}>Manage your personal information, security settings, and preferences.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              <div className={`rounded-2xl border p-6 ${cardBg}`}>
                <h2 className={`text-lg font-bold mb-5 ${isDark ? "text-white" : "text-gray-900"}`}>Personal Information</h2>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={labelCls}>First Name</label>
                    <input type="text" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))} className={inputCls} data-testid="input-profile-first-name" />
                  </div>
                  <div>
                    <label className={labelCls}>Last Name</label>
                    <input type="text" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))} className={inputCls} data-testid="input-profile-last-name" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className={labelCls}>Email Address</label>
                    <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputCls} data-testid="input-profile-email" />
                  </div>
                  <div>
                    <label className={labelCls}>Phone Number</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className={inputCls} data-testid="input-profile-phone" />
                  </div>
                </div>

                <div className="mb-4">
                  <label className={labelCls}>Address</label>
                  <input type="text" value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} className={inputCls} data-testid="input-profile-address" />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className={labelCls}>City</label>
                    <input type="text" value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className={inputCls} data-testid="input-profile-city" />
                  </div>
                  <div>
                    <label className={labelCls}>Postal Code</label>
                    <input type="text" value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))} className={inputCls} data-testid="input-profile-postal" />
                  </div>
                </div>

                {saved && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium mb-4">
                    <CheckCircle className="w-4 h-4" /> Changes saved successfully!
                  </div>
                )}

                <div className="flex justify-end">
                  <button type="submit" className="px-8 py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-all hover:shadow-lg hover:shadow-[#3328bf30]" data-testid="button-save-profile">
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right: Avatar card */}
          <div className="space-y-5">
            <div className={`rounded-2xl border p-5 text-center ${cardBg}`}>
              {/* Avatar */}
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-full flex items-center justify-center text-white text-3xl font-black">
                  {initials}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#3328bf] rounded-full flex items-center justify-center text-white hover:bg-[#2a20a8] transition-colors shadow-lg" data-testid="button-change-avatar">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{displayName}</h3>
              <p className={`text-sm ${textMuted}`}>{form.email}</p>
              <div className="flex items-center justify-center gap-1.5 mt-2">
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-3 h-3 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">Verified Identity</span>
              </div>
            </div>

            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className={`flex justify-between py-3 border-b ${isDark ? "border-[#ffffff08]" : "border-gray-100"}`}>
                <span className={`text-sm ${textMuted}`}>Member Since</span>
                <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>October 2021</span>
              </div>
              <div className="flex justify-between pt-3">
                <span className={`text-sm ${textMuted}`}>Account Type</span>
                <span className="text-sm font-semibold text-[#3328bf]">Premium Member</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
