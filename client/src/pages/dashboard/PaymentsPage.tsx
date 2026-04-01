import { useState } from "react";
import { Search, Calendar, ChevronDown, MoreVertical, X, CheckCircle, ArrowLeft, User, Phone, Zap, Wifi, Tv, Plane, Trophy, Smartphone } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useToast } from "@/hooks/use-toast";

type TabType = "Send Money" | "Pay Bills" | "Request Money" | "Internal Transfer";

const billCategories = [
  { id: "electricity", label: "Electricity", icon: Zap, color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400", providers: ["EKEDC", "IKEDC", "AEDC", "PHEDC", "BEDC"] },
  { id: "internet", label: "Internet", icon: Wifi, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400", providers: ["MTN Fiber", "Spectranet", "Smile", "Swift", "Airtel Broadband"] },
  { id: "tv", label: "TV / Cable", icon: Tv, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400", providers: ["DSTV", "GOtv", "StarTimes", "Startimes ON", "Netflix"] },
  { id: "mobile", label: "Mobile Top-Up", icon: Smartphone, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400", providers: ["MTN", "Airtel", "Glo", "9mobile"] },
  { id: "betting", label: "Betting", icon: Trophy, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400", providers: ["Bet9ja", "SportyBet", "BetKing", "1xBet", "NairaBet"] },
  { id: "travel", label: "Travel", icon: Plane, color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400", providers: ["Air Peace", "Dana Air", "Arik Air", "Ethiopian Airlines", "Kenya Airways"] },
  { id: "phone", label: "Phone Bill", icon: Phone, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400", providers: ["MTN Postpaid", "Airtel Postpaid", "Glo Postpaid"] },
];

const quickSendContacts = [
  { name: "Add New", initials: "+", color: "bg-gray-100 text-gray-600 dark:bg-[#ffffff15] dark:text-gray-300", isAdd: true },
  { name: "Sarah", initials: "SA", color: "bg-pink-100 text-pink-700", accountHint: "Chase •••• 4521" },
  { name: "David", initials: "DA", color: "bg-blue-100 text-blue-700", accountHint: "Wells •••• 8830" },
  { name: "Jessica", initials: "JE", color: "bg-purple-100 text-purple-700", accountHint: "BoA •••• 1120" },
  { name: "Marcus", initials: "MA", color: "bg-green-100 text-green-700", accountHint: "Citi •••• 3345" },
  { name: "Priya", initials: "PR", color: "bg-orange-100 text-orange-700", accountHint: "HSBC •••• 6670" },
];

const scheduledPayments = [
  { month: "OCT", day: "28", name: "Rent Payment", sub: "-₦2,100.00 • Auto-pay" },
  { month: "NOV", day: "02", name: "Internet Bill", sub: "-₦85.00 • Auto-pay" },
];

interface QuickSendModalProps {
  contact: typeof quickSendContacts[0] | null;
  onClose: () => void;
  isDark: boolean;
}

function QuickSendModal({ contact, onClose, isDark }: QuickSendModalProps) {
  const { toast } = useToast();
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);

  if (!contact) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setSuccess(true);
    setTimeout(() => {
      toast({ title: "Money Sent!", description: `₦${amount} sent to ${contact.name} successfully.` });
      onClose();
    }, 1500);
  };

  const bg = isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900";
  const inputCls = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white placeholder:text-gray-500" : "bg-gray-50 border-gray-200 text-gray-900"}`;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`w-full max-w-sm rounded-2xl border shadow-2xl p-6 ${bg}`}>
        <div className="flex items-center gap-3 mb-5">
          {step === 2 && !success && (
            <button onClick={() => setStep(1)} className={`w-8 h-8 flex items-center justify-center rounded-full ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <h2 className="text-xl font-bold flex-1">
            {success ? "Sent!" : step === 1 ? `Send to ${contact.name}` : "Confirm Transfer"}
          </h2>
          <button onClick={onClose} className={`w-8 h-8 flex items-center justify-center rounded-full ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`} data-testid="button-close-quick-send">
            <X className="w-4 h-4" />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-9 h-9 text-green-500" />
            </div>
            <p className="font-bold text-green-600 text-lg">Transfer Successful!</p>
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>₦{amount} sent to {contact.name}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Recipient info */}
            <div className={`flex items-center gap-3 p-3 rounded-xl ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${contact.color}`}>
                {contact.initials}
              </div>
              <div>
                <p className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-900"}`}>{contact.name}</p>
                {contact.accountHint && <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>{contact.accountHint}</p>}
              </div>
            </div>

            {step === 1 ? (
              <>
                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Amount (₦)</label>
                  <div className={`flex items-center gap-2 px-3 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
                    <span className="text-2xl font-bold text-gray-400">₦</span>
                    <input
                      type="number"
                      placeholder="0.00"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className={`flex-1 bg-transparent outline-none text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                      min="0.01" step="0.01" required autoFocus
                      data-testid="input-quick-send-amount"
                    />
                  </div>
                </div>

                {/* Quick amounts */}
                <div className="grid grid-cols-4 gap-2">
                  {["500", "1000", "5000", "10000"].map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAmount(a)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-all ${amount === a ? "bg-[#3328bf] text-white border-[#3328bf]" : isDark ? "border-[#ffffff15] text-gray-400 hover:border-[#3328bf]" : "border-gray-200 text-gray-700 hover:border-[#3328bf]"}`}
                      data-testid={`button-quick-amount-${a}`}
                    >
                      ₦{parseInt(a).toLocaleString()}
                    </button>
                  ))}
                </div>

                <div>
                  <label className={`block text-xs font-semibold mb-1.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Note (Optional)</label>
                  <textarea
                    placeholder="What's this for?"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className={`${inputCls} resize-none h-16`}
                    data-testid="input-quick-send-note"
                  />
                </div>
              </>
            ) : (
              <div className={`rounded-xl p-4 space-y-3 ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
                <h4 className={`text-sm font-semibold ${isDark ? "text-gray-200" : "text-gray-700"}`}>Review Transfer</h4>
                <div className="flex justify-between text-sm">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>To</span>
                  <span className="font-semibold">{contact.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>Amount</span>
                  <span className="font-bold text-[#3328bf]">₦{amount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={isDark ? "text-gray-400" : "text-gray-500"}>Fee</span>
                  <span className="font-medium text-green-500">Free</span>
                </div>
                {note && (
                  <div className="flex justify-between text-sm">
                    <span className={isDark ? "text-gray-400" : "text-gray-500"}>Note</span>
                    <span className="font-medium">{note}</span>
                  </div>
                )}
              </div>
            )}

            <button type="submit" className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-quick-send-confirm">
              {step === 1 ? "Continue" : "Confirm & Send"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function PaymentsPage() {
  const [tab, setTab] = useState<TabType>("Send Money");
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [success, setSuccess] = useState(false);
  const { toast } = useToast();

  // Quick Send state
  const [quickSendContact, setQuickSendContact] = useState<typeof quickSendContacts[0] | null>(null);

  // Bill category state
  const [selectedBillCategory, setSelectedBillCategory] = useState<string | null>(null);
  const [selectedProvider, setSelectedProvider] = useState("");
  const [billForm, setBillForm] = useState({ accountNumber: "", amount: "", phone: "" });

  const [form, setForm] = useState({
    fromAccount: "Main Checking •••• 4589",
    toRecipient: "Michael Lawson",
    amount: "1,250.00",
    date: "Today, Oct 24",
    frequency: "One-time",
    note: "",
    requestFrom: "",
    requestAmount: "",
    internalFrom: "",
    internalTo: "",
    internalAmount: "",
  });

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";
  const inputCls = `w-full px-3 py-3 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`;
  const labelCls = `block text-sm font-medium mb-1.5 ${isDark ? "text-gray-300" : "text-gray-700"}`;
  const dropdownCls = `flex items-center justify-between px-4 py-3 rounded-xl border cursor-pointer transition-all ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-white border-gray-200"}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => { setSuccess(false); }, 3000);
    toast({ title: "Payment sent!", description: `Successfully processed ${tab}.` });
  };

  const handleBillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    const catLabel = billCategories.find(c => c.id === selectedBillCategory)?.label || "Bill";
    setTimeout(() => {
      toast({ title: `${catLabel} paid!`, description: `₦${billForm.amount} paid to ${selectedProvider}.` });
      setSuccess(false);
      setSelectedBillCategory(null);
      setSelectedProvider("");
      setBillForm({ accountNumber: "", amount: "", phone: "" });
    }, 1500);
  };

  const selectedCategory = billCategories.find(c => c.id === selectedBillCategory);

  const renderForm = () => {
    if (tab === "Send Money") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={labelCls}>From Account</label>
            <div className={dropdownCls}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#3328bf] rounded-xl flex items-center justify-center">
                  <span className="text-white text-xs">💳</span>
                </div>
                <div>
                  <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{form.fromAccount}</p>
                  <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Balance: ₦12,450.00</p>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
            </div>
          </div>

          <div>
            <label className={labelCls}>To Recipient</label>
            <div className={dropdownCls}>
              <div className="flex items-center gap-3 flex-1">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">ML</div>
                <div>
                  <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{form.toRecipient}</p>
                  <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Chase Bank •••• 1290</p>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
            </div>
          </div>

          <div>
            <label className={labelCls}>Amount</label>
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className={`text-2xl font-bold text-gray-400`}>₦</span>
              <input
                type="text"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                className={`flex-1 bg-transparent outline-none text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                data-testid="input-payment-amount"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Date</label>
              <div className={dropdownCls}>
                <span className={`text-sm ${isDark ? "text-white" : "text-gray-900"}`}>{form.date}</span>
                <Calendar className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Frequency</label>
              <div className={dropdownCls}>
                <span className={`text-sm ${isDark ? "text-white" : "text-gray-900"}`}>{form.frequency}</span>
                <ChevronDown className={`w-4 h-4 ${isDark ? "text-gray-400" : "text-gray-500"}`} />
              </div>
            </div>
          </div>

          <div>
            <label className={labelCls}>Note (Optional)</label>
            <textarea
              placeholder="Add a note for this payment..."
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className={`${inputCls} resize-none h-20`}
              data-testid="input-payment-note"
            />
          </div>

          {success && (
            <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium">
              <CheckCircle className="w-4 h-4" /> Payment sent successfully!
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => setForm((f) => ({ ...f, amount: "", note: "" }))} className={`flex-1 py-3.5 rounded-xl border font-semibold text-sm transition-colors ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`} data-testid="button-cancel-payment">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-3.5 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-review-payment">
              Review Payment
            </button>
          </div>
        </form>
      );
    }

    if (tab === "Pay Bills") {
      if (!selectedBillCategory) {
        return (
          <div className="space-y-4">
            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>Select a bill category to get started:</p>
            <div className="grid grid-cols-2 gap-3">
              {billCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedBillCategory(cat.id); setSelectedProvider(""); }}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all hover:border-[#3328bf] hover:shadow-md group ${isDark ? "border-[#ffffff15] bg-[#ffffff05] hover:bg-[#3328bf08]" : "border-gray-200 bg-white hover:bg-[#3328bf05]"}`}
                  data-testid={`button-bill-cat-${cat.id}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cat.color}`}>
                    <cat.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-sm font-semibold group-hover:text-[#3328bf] transition-colors ${isDark ? "text-gray-200" : "text-gray-800"}`}>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        );
      }

      return (
        <form onSubmit={handleBillSubmit} className="space-y-4">
          {/* Back button */}
          <button
            type="button"
            onClick={() => { setSelectedBillCategory(null); setSelectedProvider(""); setBillForm({ accountNumber: "", amount: "", phone: "" }); }}
            className={`flex items-center gap-2 text-sm font-medium mb-2 ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"} transition-colors`}
            data-testid="button-bill-back"
          >
            <ArrowLeft className="w-4 h-4" />
            {selectedCategory?.label} — Select Provider
          </button>

          {/* Selected category header */}
          <div className={`flex items-center gap-3 p-3 rounded-xl ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedCategory?.color}`}>
              {selectedCategory && <selectedCategory.icon className="w-5 h-5" />}
            </div>
            <span className={`font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{selectedCategory?.label}</span>
          </div>

          {/* Provider selection */}
          <div>
            <label className={labelCls}>Select Provider</label>
            <select
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value)}
              required
              className={`${inputCls} cursor-pointer`}
              data-testid="select-bill-provider"
            >
              <option value="">Choose provider...</option>
              {selectedCategory?.providers.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Account / Meter / Phone number */}
          {selectedBillCategory === "mobile" || selectedBillCategory === "phone" ? (
            <div>
              <label className={labelCls}>Phone Number</label>
              <input
                type="tel"
                placeholder="08012345678"
                value={billForm.phone}
                onChange={(e) => setBillForm(f => ({ ...f, phone: e.target.value }))}
                className={inputCls}
                required
                data-testid="input-bill-phone"
              />
            </div>
          ) : (
            <div>
              <label className={labelCls}>
                {selectedBillCategory === "electricity" ? "Meter Number" : selectedBillCategory === "betting" ? "Betting Account ID" : selectedBillCategory === "travel" ? "Booking Reference" : "Account Number / Smartcard"}
              </label>
              <input
                type="text"
                placeholder={selectedBillCategory === "electricity" ? "Enter meter number" : selectedBillCategory === "betting" ? "Enter account ID" : "Enter account number"}
                value={billForm.accountNumber}
                onChange={(e) => setBillForm(f => ({ ...f, accountNumber: e.target.value }))}
                className={inputCls}
                required
                data-testid="input-bill-account-number"
              />
            </div>
          )}

          {/* Amount */}
          <div>
            <label className={labelCls}>Amount (₦)</label>
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="text-2xl font-bold text-gray-400">₦</span>
              <input
                type="number"
                placeholder="0.00"
                value={billForm.amount}
                onChange={(e) => setBillForm(f => ({ ...f, amount: e.target.value }))}
                className={`flex-1 bg-transparent outline-none text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}
                min="0.01" step="0.01" required
                data-testid="input-bill-amount"
              />
            </div>
          </div>

          {/* Quick amount shortcuts */}
          {(selectedBillCategory === "mobile" || selectedBillCategory === "betting") && (
            <div className="grid grid-cols-4 gap-2">
              {["500", "1000", "2000", "5000"].map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setBillForm(f => ({ ...f, amount: a }))}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${billForm.amount === a ? "bg-[#3328bf] text-white border-[#3328bf]" : isDark ? "border-[#ffffff15] text-gray-400 hover:border-[#3328bf]" : "border-gray-200 text-gray-700 hover:border-[#3328bf]"}`}
                  data-testid={`button-bill-quick-${a}`}
                >
                  ₦{parseInt(a).toLocaleString()}
                </button>
              ))}
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium">
              <CheckCircle className="w-4 h-4" /> Payment successful!
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => { setSelectedBillCategory(null); setSelectedProvider(""); }} className={`flex-1 py-3.5 rounded-xl border font-semibold text-sm ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`} data-testid="button-cancel-bill">
              Cancel
            </button>
            <button type="submit" className="flex-1 py-3.5 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-pay-bill">
              Pay {selectedCategory?.label}
            </button>
          </div>
        </form>
      );
    }

    if (tab === "Request Money") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={labelCls}>Request From</label>
            <div className={`flex items-center gap-2 px-3 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] focus-within:ring-2 focus-within:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <input type="text" placeholder="Name, email, or phone" value={form.requestFrom} onChange={(e) => setForm((f) => ({ ...f, requestFrom: e.target.value }))} className={`flex-1 bg-transparent outline-none text-sm ${isDark ? "text-white placeholder:text-gray-500" : "text-gray-900"}`} required data-testid="input-request-from" />
            </div>
          </div>
          <div>
            <label className={labelCls}>Amount (₦)</label>
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="text-2xl font-bold text-gray-400">₦</span>
              <input type="number" placeholder="0.00" value={form.requestAmount} onChange={(e) => setForm((f) => ({ ...f, requestAmount: e.target.value }))} className={`flex-1 bg-transparent outline-none text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`} required min="0.01" data-testid="input-request-amount" />
            </div>
          </div>
          <div>
            <label className={labelCls}>Message (Optional)</label>
            <textarea placeholder="Reason for request..." className={`${inputCls} resize-none h-20`} data-testid="input-request-message" />
          </div>
          {success && <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium"><CheckCircle className="w-4 h-4" /> Request sent!</div>}
          <button type="submit" className="w-full py-3.5 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-send-request">Send Request</button>
        </form>
      );
    }

    if (tab === "Internal Transfer") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className={labelCls}>From Account</label>
            <select value={form.internalFrom} onChange={(e) => setForm((f) => ({ ...f, internalFrom: e.target.value }))} className={`${inputCls} cursor-pointer`} required data-testid="select-from-account">
              <option value="">Select account</option>
              <option value="checking">Main Checking •••• 4589 — ₦12,450.00</option>
              <option value="savings">Savings Account •••• 7823 — ₦45,200.00</option>
              <option value="travel">Travel Card •••• 1290 — ₦3,820.00</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>To Account</label>
            <select value={form.internalTo} onChange={(e) => setForm((f) => ({ ...f, internalTo: e.target.value }))} className={`${inputCls} cursor-pointer`} required data-testid="select-to-account">
              <option value="">Select account</option>
              <option value="checking">Main Checking •••• 4589</option>
              <option value="savings">Savings Account •••• 7823</option>
              <option value="travel">Travel Card •••• 1290</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Transfer Amount (₦)</label>
            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all focus-within:border-[#3328bf] ${isDark ? "bg-[#ffffff08] border-[#ffffff15]" : "bg-gray-50 border-gray-200"}`}>
              <span className="text-2xl font-bold text-gray-400">₦</span>
              <input type="number" placeholder="0.00" value={form.internalAmount} onChange={(e) => setForm((f) => ({ ...f, internalAmount: e.target.value }))} className={`flex-1 bg-transparent outline-none text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`} required min="0.01" data-testid="input-internal-amount" />
            </div>
          </div>
          {success && <div className="flex items-center gap-2 px-4 py-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-medium"><CheckCircle className="w-4 h-4" /> Transfer completed!</div>}
          <button type="submit" className="w-full py-3.5 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors" data-testid="button-internal-transfer">Transfer Funds</button>
        </form>
      );
    }
  };

  return (
    <DashboardLayout searchPlaceholder="Search transactions, payments...">
      <QuickSendModal
        contact={quickSendContact}
        onClose={() => setQuickSendContact(null)}
        isDark={isDark}
      />

      <div className="p-4 md:p-6 space-y-5">
        <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Payments &amp; Transfers</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main form */}
          <div className="lg:col-span-2">
            <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
              {/* Tabs */}
              <div className={`flex items-center border-b px-5 pt-4 gap-1 overflow-x-auto ${isDark ? "border-[#ffffff10]" : "border-gray-200"}`}>
                {(["Send Money", "Pay Bills", "Request Money", "Internal Transfer"] as TabType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => { setTab(t); setSuccess(false); setSelectedBillCategory(null); }}
                    className={`px-4 py-2.5 text-sm font-semibold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${tab === t ? "border-[#3328bf] text-[#3328bf] bg-[#3328bf08]" : `border-transparent ${isDark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900"}`}`}
                    data-testid={`tab-${t.replace(/\s/g, "-").toLowerCase()}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {renderForm()}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-5">
            {/* Quick Send */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Quick Send</h3>
                <button className={isDark ? "text-gray-400 hover:text-white" : "text-gray-400 hover:text-gray-700"} data-testid="button-search-contacts">
                  <Search className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {quickSendContacts.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (c.isAdd) {
                        toast({ title: "Add Contact", description: "Coming soon — add new contacts from your address book." });
                        return;
                      }
                      setQuickSendContact(c);
                    }}
                    className="flex flex-col items-center gap-1.5 hover:opacity-80 active:scale-95 transition-all group"
                    data-testid={`contact-${c.name.toLowerCase()}`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm group-hover:ring-2 group-hover:ring-[#3328bf] group-hover:ring-offset-2 transition-all ${c.color}`}>
                      {c.isAdd ? "+" : c.initials}
                    </div>
                    <span className={`text-xs ${isDark ? "text-gray-400" : "text-gray-600"}`}>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Scheduled Payments */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Scheduled Payments</h3>
                <button className={`text-sm font-medium ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"} hover:opacity-80`} data-testid="button-view-all-scheduled">View All</button>
              </div>
              <div className="space-y-3">
                {scheduledPayments.map((p, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${isDark ? "border-[#ffffff10]" : "border-gray-100"}`}>
                    <div className={`flex-shrink-0 w-10 text-center rounded-lg py-1 ${isDark ? "bg-[#3328bf20]" : "bg-[#3328bf10]"}`}>
                      <p className={`text-[10px] font-bold ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"}`}>{p.month}</p>
                      <p className={`text-lg font-black ${isDark ? "text-white" : "text-gray-900"}`}>{p.day}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{p.name}</p>
                      <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>{p.sub}</p>
                    </div>
                    <button className={isDark ? "text-gray-500" : "text-gray-400"} data-testid={`button-scheduled-more-${i}`}>
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
