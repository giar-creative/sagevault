import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  Send, Download, Plus, Lock, SlidersHorizontal, MoreHorizontal,
  Wifi, Music, X, CheckCircle, Copy, CreditCard, Building2, Link2
} from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useUser } from "@/context/UserContext";

const NIGERIAN_BANKS = [
  "Access Bank", "First Bank", "GTBank (Guaranty Trust)", "Zenith Bank", "UBA",
  "Fidelity Bank", "FCMB", "Polaris Bank", "Sterling Bank", "Wema Bank",
  "Stanbic IBTC Bank", "Union Bank", "Ecobank Nigeria", "Keystone Bank",
  "Providus Bank", "OPay", "Palmpay", "Kuda Bank", "Moniepoint", "VFD Microfinance Bank",
];

const cashFlowData = [
  { month: "Jan", income: 8000, expenses: 5000 },
  { month: "Feb", income: 6500, expenses: 4500 },
  { month: "Mar", income: 9000, expenses: 6000 },
  { month: "Apr", income: 7000, expenses: 5500 },
  { month: "May", income: 11000, expenses: 7000 },
  { month: "Jun", income: 12000, expenses: 8000 },
];

const recurringPayments = [
  { icon: Wifi, name: "Airtel Wifi", sub: "Autopay • Oct 28", amount: "-₦79", color: "text-[#3328bf]" },
  { icon: Music, name: "Spotify Family", sub: "Subscription • Oct 29", amount: "-₦16", color: "text-green-500" },
  { icon: Music, name: "Spotify Family", sub: "Subscription • Oct 29", amount: "-₦16", color: "text-green-500" },
  { icon: Wifi, name: "Airtel Wifi", sub: "Autopay • Oct 28", amount: "-₦79", color: "text-[#3328bf]" },
];

type ModalType = "send" | "receive" | "topup" | "lock" | "limits" | null;

function Modal({ type, onClose, isDark, displayName, username }: {
  type: ModalType;
  onClose: () => void;
  isDark: boolean;
  displayName: string;
  username: string;
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    bank: "", accountNumber: "", accountName: "", amount: "", remark: "",
    topupMethod: "card", limitAmount: "500"
  });
  const [locked, setLocked] = useState(false);
  const [success, setSuccess] = useState(false);
  const [copied, setCopied] = useState<"account" | "link" | null>(null);

  if (!type) return null;

  const accountNumber = "0145678923";
  const paymentLink = `https://sagepay.vlt/pay/${username}`;

  const bg = isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900";
  const inputCls = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-all focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white placeholder:text-gray-500" : "bg-gray-50 border-gray-200 text-gray-900 placeholder:text-gray-400"}`;
  const labelCls = `block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`;
  const selectCls = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none transition-all focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`;

  const handleCopy = (value: string, key: "account" | "link") => {
    navigator.clipboard.writeText(value);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleAccountNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    setForm((f) => ({
      ...f,
      accountNumber: digits,
      accountName: digits.length === 10 ? "Verified Account Holder" : "",
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setSuccess(true);
  };

  const titles: Record<string, string> = {
    send: "Send Money", receive: "Receive Money", topup: "Top Up Account",
    lock: locked ? "Card Locked" : "Lock Card", limits: "Spending Limits"
  };

  const renderContent = () => {
    if (success) {
      return (
        <div className="flex flex-col items-center gap-4 py-6">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-9 h-9 text-green-500" />
          </div>
          <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {type === "send" ? "Transfer Sent!" : type === "topup" ? "Top Up Successful!" : "Done!"}
          </h3>
          <p className={`text-sm text-center ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {type === "send" && `₦${form.amount} has been sent to ${form.accountName || "recipient"} successfully.`}
            {type === "topup" && `₦${form.amount} has been added to your account.`}
          </p>
          <button onClick={onClose} className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors">
            Done
          </button>
        </div>
      );
    }

    if (type === "send") {
      return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {step === 1 ? (
            <>
              <div>
                <label className={labelCls}>Select Bank</label>
                <select
                  value={form.bank}
                  onChange={(e) => setForm((f) => ({ ...f, bank: e.target.value }))}
                  className={selectCls}
                  required
                  data-testid="select-bank"
                >
                  <option value="">-- Choose a bank --</option>
                  {NIGERIAN_BANKS.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Account Number</label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 10-digit account number"
                  value={form.accountNumber}
                  onChange={(e) => handleAccountNumberChange(e.target.value)}
                  className={inputCls}
                  maxLength={10}
                  required
                  data-testid="input-account-number"
                />
              </div>
              {form.accountNumber.length === 10 && (
                <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${isDark ? "bg-green-900/20 border-green-700/40" : "bg-green-50 border-green-200"}`}>
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span className={`text-sm font-semibold ${isDark ? "text-green-400" : "text-green-700"}`}>
                    {form.accountName}
                  </span>
                </div>
              )}
              <div>
                <label className={labelCls}>Amount (₦)</label>
                <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
                  <span className={`font-bold text-lg ${isDark ? "text-gray-400" : "text-gray-400"}`}>₦</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                    className={`flex-1 bg-transparent outline-none text-lg font-bold ${isDark ? "text-white placeholder:text-gray-500" : "text-gray-900"}`}
                    min="1" step="1" required
                    data-testid="input-amount-send"
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Remark (Optional)</label>
                <input
                  type="text"
                  placeholder="What's this for?"
                  value={form.remark}
                  onChange={(e) => setForm((f) => ({ ...f, remark: e.target.value }))}
                  className={inputCls}
                  data-testid="input-remark"
                />
              </div>
            </>
          ) : (
            <div className={`rounded-xl p-4 space-y-3 ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
              <h4 className={`font-semibold ${isDark ? "text-gray-200" : "text-gray-700"}`}>Review Transfer</h4>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>Bank</span>
                <span className="font-medium">{form.bank}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>Account No.</span>
                <span className="font-medium font-mono">{form.accountNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>Account Name</span>
                <span className="font-medium">{form.accountName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>Amount</span>
                <span className="font-bold text-[#3328bf]">₦{parseFloat(form.amount || "0").toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className={isDark ? "text-gray-400" : "text-gray-500"}>Fee</span>
                <span className="font-medium text-green-500">Free</span>
              </div>
              {form.remark && (
                <div className="flex justify-between text-sm">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>Remark</span>
                  <span className="font-medium">{form.remark}</span>
                </div>
              )}
            </div>
          )}
          <div className="flex gap-3 mt-2">
            {step === 2 && (
              <button type="button" onClick={() => setStep(1)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-colors ${isDark ? "border-[#ffffff20] text-gray-300 hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
                Back
              </button>
            )}
            <button type="submit" className="flex-1 py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-send-confirm">
              {step === 1 ? "Continue" : "Confirm Send"}
            </button>
          </div>
        </form>
      );
    }

    if (type === "receive") {
      return (
        <div className="flex flex-col gap-4">
          <div className={`rounded-2xl p-5 space-y-4 ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-[#3328bf30]" : "bg-[#3328bf10]"}`}>
                <Building2 className="w-5 h-5 text-[#3328bf]" />
              </div>
              <div>
                <p className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-gray-500"}`}>Bank Name</p>
                <p className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Providus Bank (SageVault)</p>
              </div>
            </div>

            <div>
              <p className={`text-xs font-semibold mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Account Number</p>
              <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
                <span className={`flex-1 text-base font-mono font-bold tracking-wider ${isDark ? "text-white" : "text-gray-900"}`}>{accountNumber}</span>
                <button
                  onClick={() => handleCopy(accountNumber, "account")}
                  className="p-1 hover:opacity-80 transition-opacity flex items-center gap-1"
                  data-testid="button-copy-account"
                >
                  {copied === "account" ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-[#3328bf]" />}
                </button>
              </div>
            </div>

            <div>
              <p className={`text-xs font-semibold mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Account Name</p>
              <div className={`px-3 py-2.5 rounded-xl border ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
                <span className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{displayName}</span>
              </div>
            </div>
          </div>

          <div className={`rounded-2xl p-4 border ${isDark ? "border-[#ffffff10] bg-[#ffffff05]" : "border-gray-200 bg-gray-50"}`}>
            <div className="flex items-center gap-2 mb-3">
              <Link2 className="w-4 h-4 text-[#3328bf]" />
              <p className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-gray-500"}`}>Payment Link</p>
            </div>
            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-white border-gray-200"}`}>
              <span className={`flex-1 text-xs font-mono truncate ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"}`}>{paymentLink}</span>
              <button
                onClick={() => handleCopy(paymentLink, "link")}
                className="p-1 hover:opacity-80 transition-opacity flex-shrink-0"
                data-testid="button-copy-link"
              >
                {copied === "link" ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-[#3328bf]" />}
              </button>
            </div>
            <p className={`text-xs mt-2 ${isDark ? "text-gray-500" : "text-gray-400"}`}>Share this link to receive money from anyone</p>
          </div>

          <button onClick={onClose} className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-receive-done">
            Done
          </button>
        </div>
      );
    }

    if (type === "topup") {
      return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className={labelCls}>Top Up Method</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { value: "card", label: "Debit/Credit Card", icon: CreditCard },
                { value: "bank", label: "Bank Transfer", icon: Download },
              ].map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, topupMethod: m.value }))}
                  className={`flex flex-col items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${
                    form.topupMethod === m.value
                      ? "border-[#3328bf] bg-[#3328bf10] text-[#3328bf]"
                      : isDark
                      ? "border-[#ffffff15] text-gray-400 hover:border-[#3328bf50]"
                      : "border-gray-200 text-gray-600 hover:border-[#3328bf50]"
                  }`}
                  data-testid={`button-topup-${m.value}`}
                >
                  <m.icon className="w-5 h-5" />
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={labelCls}>Amount (₦)</label>
            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="font-bold text-lg text-gray-400">₦</span>
              <input
                type="number"
                placeholder="0"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                className={`flex-1 bg-transparent outline-none text-lg font-bold ${isDark ? "text-white placeholder:text-gray-500" : "text-gray-900"}`}
                min="1" step="1" required
                data-testid="input-amount-topup"
              />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {["5000", "10000", "25000", "50000"].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setForm((f) => ({ ...f, amount: amt }))}
                className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                  form.amount === amt
                    ? "bg-[#3328bf] text-white border-[#3328bf]"
                    : isDark
                    ? "border-[#ffffff15] text-gray-400 hover:border-[#3328bf]"
                    : "border-gray-200 text-gray-700 hover:border-[#3328bf]"
                }`}
                data-testid={`button-quick-amount-${amt}`}
              >
                ₦{parseInt(amt).toLocaleString()}
              </button>
            ))}
          </div>
          {form.topupMethod === "card" && (
            <div className="flex flex-col gap-3">
              <div>
                <label className={labelCls}>Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" maxLength={19} className={inputCls} data-testid="input-card-number" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Expiry</label>
                  <input type="text" placeholder="MM/YY" maxLength={5} className={inputCls} data-testid="input-expiry" />
                </div>
                <div>
                  <label className={labelCls}>CVV</label>
                  <input type="text" placeholder="123" maxLength={4} className={inputCls} data-testid="input-cvv" />
                </div>
              </div>
            </div>
          )}
          <button type="submit" className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors mt-2" data-testid="button-topup-confirm">
            Top Up Now
          </button>
        </form>
      );
    }

    if (type === "lock") {
      return (
        <div className="flex flex-col gap-5">
          <div className={`rounded-2xl p-5 flex flex-col items-center gap-4 ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
            <div className={`w-20 h-20 rounded-full flex items-center justify-center ${locked ? "bg-red-100" : "bg-[#3328bf10]"}`}>
              <Lock className={`w-10 h-10 ${locked ? "text-red-500" : "text-[#3328bf]"}`} />
            </div>
            <div className="text-center">
              <h4 className={`font-bold text-lg ${isDark ? "text-white" : "text-gray-900"}`}>
                {locked ? "Card is Locked" : "Lock Your Card"}
              </h4>
              <p className={`text-sm mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                {locked
                  ? "Your card is temporarily disabled. No new transactions can be made."
                  : "Temporarily disable your card to prevent unauthorized transactions."}
              </p>
            </div>
          </div>
          <div className={`rounded-xl border p-4 space-y-3 ${isDark ? "border-[#ffffff10]" : "border-gray-200"}`}>
            <p className={`text-xs font-semibold ${isDark ? "text-gray-400" : "text-gray-500"}`}>CARD DETAILS</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-md flex items-center justify-center">
                <CreditCard className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>Personal Card •••• 4589</p>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Expires 08/28 · Visa</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => { setLocked((p) => !p); }}
            className={`w-full py-3 font-bold rounded-xl transition-all ${locked ? "bg-green-500 hover:bg-green-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"}`}
            data-testid="button-lock-card-confirm"
          >
            {locked ? "Unlock Card" : "Lock Card Now"}
          </button>
          <button onClick={onClose} className={`w-full py-3 rounded-xl border font-semibold text-sm transition-colors ${isDark ? "border-[#ffffff20] text-gray-300 hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}>
            Cancel
          </button>
        </div>
      );
    }

    if (type === "limits") {
      return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            Set daily or monthly spending limits on your card to keep your budget on track.
          </p>
          <div>
            <label className={labelCls}>Daily Limit (₦)</label>
            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="font-bold text-lg text-gray-400">₦</span>
              <input
                type="number"
                placeholder="50000"
                value={form.limitAmount}
                onChange={(e) => setForm((f) => ({ ...f, limitAmount: e.target.value }))}
                className={`flex-1 bg-transparent outline-none text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                min="1" required
                data-testid="input-daily-limit"
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Monthly Limit (₦)</label>
            <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="font-bold text-lg text-gray-400">₦</span>
              <input
                type="number"
                placeholder="500000"
                className={`flex-1 bg-transparent outline-none text-lg font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                min="1"
                data-testid="input-monthly-limit"
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Transaction Categories</label>
            <div className="flex flex-wrap gap-2 mt-1">
              {["Online Shopping", "Dining", "Travel", "ATM", "Entertainment", "Groceries"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${isDark ? "border-[#ffffff20] text-gray-400 hover:border-[#3328bf] hover:text-[#7c6ef5]" : "border-gray-200 text-gray-600 hover:border-[#3328bf] hover:text-[#3328bf]"}`}
                  data-testid={`button-category-${cat.replace(/\s/g, "-").toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          {step === 2 && (
            <div className={`rounded-xl p-4 ${isDark ? "bg-[#ffffff08]" : "bg-green-50"}`}>
              <p className="text-sm text-green-600 font-medium flex items-center gap-2">
                <CheckCircle className="w-4 h-4" /> Limits saved successfully!
              </p>
            </div>
          )}
          <button type="submit" className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors mt-2" data-testid="button-limits-save">
            {step === 2 ? "Close" : "Save Limits"}
          </button>
        </form>
      );
    }

    return null;
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 max-h-[90vh] overflow-y-auto ${bg}`}>
        <div className="flex items-center justify-between mb-5">
          <h2 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{titles[type!]}</h2>
          <button onClick={onClose} className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`} data-testid="button-close-modal">
            <X className="w-4 h-4" />
          </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useUser();
  const [modal, setModal] = useState<ModalType>(null);
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() || user.username : "Godgift Aroh";
  const username = user?.username || "user";

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";
  const textMuted = isDark ? "text-gray-400" : "text-gray-500";

  return (
    <DashboardLayout searchPlaceholder="Search cards, merchants...">
      {modal && <Modal type={modal} onClose={() => setModal(null)} isDark={isDark} displayName={displayName} username={username} />}

      <div className="p-4 md:p-6 space-y-6">
        <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Account Overview</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-5">
            {/* Total Balance card */}
            <div className={`rounded-2xl border p-6 ${cardBg}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className={`text-sm font-medium ${textMuted}`}>Total Balance</p>
                  <p className={`text-xs ${textMuted}`}>Across all accounts</p>
                </div>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-[#3328bf20]" : "bg-[#3328bf10]"}`}>
                  <CreditCard className="w-5 h-5 text-[#3328bf]" />
                </div>
              </div>
              <p className={`text-4xl font-black mt-3 ${isDark ? "text-white" : "text-gray-900"}`}>₦124,562.00</p>
              <p className="text-sm text-green-500 font-medium mt-1">↑ +2.5% from last month</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <button onClick={() => setModal("send")} className="flex items-center gap-2 px-4 py-2.5 bg-[#3328bf] text-white rounded-xl font-semibold text-sm hover:bg-[#2a20a8] transition-all hover:shadow-lg hover:shadow-[#3328bf30] active:scale-95" data-testid="button-send-money">
                  <Send className="w-4 h-4" /> Send Money
                </button>
                <button onClick={() => setModal("receive")} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border transition-all active:scale-95 ${isDark ? "border-[#ffffff20] text-white hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`} data-testid="button-receive">
                  <Download className="w-4 h-4" /> Receive
                </button>
                <button onClick={() => setModal("topup")} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm border transition-all active:scale-95 ${isDark ? "border-[#ffffff20] text-white hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`} data-testid="button-top-up">
                  <Plus className="w-4 h-4" /> Top Up
                </button>
              </div>
            </div>

            {/* Cash flow chart */}
            <div className={`rounded-2xl border p-6 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Cash Flow Analytics</h3>
                  <p className={`text-xs ${textMuted}`}>Income vs Expenses over the last 6 months</p>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={cashFlowData} barGap={4} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "#ffffff10" : "#f0f0f0"} vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: isDark ? "#9ca3af" : "#6b7280", fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ background: isDark ? "#1a1a2e" : "#fff", border: `1px solid ${isDark ? "#ffffff15" : "#e5e7eb"}`, borderRadius: 12, color: isDark ? "#fff" : "#111" }}
                    formatter={(val) => [`₦${Number(val).toLocaleString()}`, ""]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12, color: isDark ? "#9ca3af" : "#6b7280" }} />
                  <Bar dataKey="income" name="Income" fill="#3328bf" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="expenses" name="Expenses" fill={isDark ? "#ffffff20" : "#e5e7eb"} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Recurring Payments */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Recurring payments</h3>
                <span className={`text-xs font-medium px-2 py-1 rounded-lg ${isDark ? "bg-[#ffffff08] text-gray-400" : "bg-gray-100 text-gray-500"}`}>This week</span>
              </div>
              <div className="space-y-3">
                {recurringPayments.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${isDark ? "bg-[#ffffff08]" : "bg-gray-100"}`}>
                      <item.icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold truncate ${isDark ? "text-white" : "text-gray-900"}`}>{item.name}</p>
                      <p className={`text-xs truncate ${textMuted}`}>{item.sub}</p>
                    </div>
                    <span className={`text-sm font-bold ${isDark ? "text-gray-200" : "text-gray-700"}`}>{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* My Cards */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>My Cards</h3>
                <button className="w-7 h-7 bg-[#3328bf] rounded-lg flex items-center justify-center hover:bg-[#2a20a8] transition-colors" data-testid="button-add-card">
                  <Plus className="w-4 h-4 text-white" />
                </button>
              </div>

              {/* Card visual */}
              <div className="relative w-full h-36 bg-gradient-to-br from-[#3328bf] to-[#6600ff] rounded-2xl p-4 mb-4 overflow-hidden shadow-lg">
                <div className="absolute top-2 right-3 opacity-20 text-white text-[80px] font-black leading-none select-none">◉</div>
                <div className="absolute top-4 right-4">
                  <div className="flex gap-1">
                    <div className="w-5 h-5 rounded-full bg-white opacity-40" />
                    <div className="w-5 h-5 rounded-full bg-white opacity-20 -ml-2" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-white/70 text-[10px] font-medium tracking-widest mb-1">CARD HOLDER</p>
                  <p className="text-white font-bold text-sm">{displayName}</p>
                </div>
                <div className="absolute bottom-4 right-4 text-right">
                  <p className="text-white/70 text-[10px] font-medium tracking-widest mb-1">EXPIRES</p>
                  <p className="text-white font-bold text-sm">12/28</p>
                </div>
                <div className="absolute top-4 left-4">
                  <div className="w-8 h-6 bg-white/30 rounded-md" />
                </div>
                <p className="absolute bottom-10 left-4 text-white font-mono text-sm tracking-widest">
                  ✦✦✦✦ ✦✦✦✦ ✦✦✦✦ 4289
                </p>
              </div>

              {/* Quick actions */}
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => setModal("lock")} className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all hover:border-[#3328bf] hover:text-[#3328bf] ${isDark ? "border-[#ffffff15] text-gray-400" : "border-gray-200 text-gray-600"}`} data-testid="button-lock-card">
                  <Lock className="w-4 h-4" />
                  <span className="text-xs font-medium">Lock Card</span>
                </button>
                <button onClick={() => setModal("limits")} className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all hover:border-[#3328bf] hover:text-[#3328bf] ${isDark ? "border-[#ffffff15] text-gray-400" : "border-gray-200 text-gray-600"}`} data-testid="button-limits">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="text-xs font-medium">Limits</span>
                </button>
                <button className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all hover:border-[#3328bf] hover:text-[#3328bf] ${isDark ? "border-[#ffffff15] text-gray-400" : "border-gray-200 text-gray-600"}`} data-testid="button-more">
                  <MoreHorizontal className="w-4 h-4" />
                  <span className="text-xs font-medium">More</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
