import { useState, useEffect } from "react";
import { Calendar, Plus, Loader2 } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useUser } from "@/context/UserContext";

type FilterType = "All" | "Credit" | "Debit";
type StatusType = "Completed" | "Pending" | "Failed";

interface Transaction {
  id: string;
  name: string;
  sub: string;
  type: string;
  status: StatusType;
  amount: string;
  icon: string;
  createdAt: string;
}

const statusStyle: Record<StatusType, string> = {
  Completed: "bg-gray-100 text-gray-600 dark:bg-[#ffffff10] dark:text-gray-400",
  Pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  Failed: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
};

function formatAmount(amount: string) {
  const n = parseFloat(amount);
  return n >= 0 ? `+₦${Math.abs(n).toFixed(2)}` : `-₦${Math.abs(n).toFixed(2)}`;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return `Today, ${d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  if (diffDays === 1) return "Yesterday";
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function TransactionsPage() {
  const { user } = useUser();
  const [filter, setFilter] = useState<FilterType>("All");
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [showModal, setShowModal] = useState(false);
  const [transferForm, setTransferForm] = useState({ recipient: "", amount: "", type: "Credit", note: "" });
  const [transferSuccess, setTransferSuccess] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    fetch(`/api/transactions/${user.id}`)
      .then((r) => r.json())
      .then((data) => {
        setTransactions(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user?.id]);

  const filtered = filter === "All"
    ? transactions
    : transactions.filter((t) => t.type === filter);

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.id) return;
    setSubmitting(true);
    try {
      const amtNum = parseFloat(transferForm.amount);
      const signedAmount = transferForm.type === "Credit" ? -Math.abs(amtNum) : Math.abs(amtNum);
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user.id,
          name: transferForm.recipient,
          sub: transferForm.note || "Transfer",
          type: transferForm.type,
          status: "Pending",
          amount: signedAmount.toFixed(2),
          icon: "👤",
        }),
      });
      if (res.ok) {
        const newTx = await res.json();
        setTransactions((prev) => [newTx, ...prev]);
        setTransferSuccess(true);
        setTimeout(() => {
          setShowModal(false);
          setTransferSuccess(false);
          setTransferForm({ recipient: "", amount: "", type: "Credit", note: "" });
        }, 2000);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout searchPlaceholder="Search transactions, payments...">
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className={`w-full max-w-md rounded-2xl border shadow-2xl p-6 ${isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900"}`}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold">New Transfer</h2>
              <button onClick={() => setShowModal(false)} className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`}>✕</button>
            </div>
            {transferSuccess ? (
              <div className="flex flex-col items-center gap-3 py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-3xl">✓</span>
                </div>
                <p className="font-bold text-green-600">Transfer initiated!</p>
              </div>
            ) : (
              <form onSubmit={handleTransfer} className="flex flex-col gap-4">
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Recipient</label>
                  <input type="text" placeholder="Name, email, or account" value={transferForm.recipient} onChange={(e) => setTransferForm((f) => ({ ...f, recipient: e.target.value }))} required
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`} />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Amount (₦)</label>
                  <input type="number" placeholder="0.00" value={transferForm.amount} onChange={(e) => setTransferForm((f) => ({ ...f, amount: e.target.value }))} required min="0.01" step="0.01"
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`} />
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Type</label>
                  <select value={transferForm.type} onChange={(e) => setTransferForm((f) => ({ ...f, type: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] ${isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`}>
                    <option value="Credit">Credit (outgoing)</option>
                    <option value="Debit">Debit (incoming)</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Note (optional)</label>
                  <input type="text" placeholder="What's it for?" value={transferForm.note} onChange={(e) => setTransferForm((f) => ({ ...f, note: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`} />
                </div>
                <div className="flex gap-3 mt-2">
                  <button type="button" onClick={() => setShowModal(false)} className={`flex-1 py-3 rounded-xl border font-semibold text-sm transition-colors ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`}>Cancel</button>
                  <button type="submit" disabled={submitting} className="flex-1 py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />} Send
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <div className="p-4 md:p-6 space-y-5">
        <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Transactions</h1>

        <div className="flex flex-wrap items-center gap-3">
          <div className={`flex items-center rounded-xl border p-1 gap-1 ${isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200"}`}>
            {(["All", "Credit", "Debit"] as FilterType[]).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 md:px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${filter === f ? "bg-[#3328bf] text-white" : isDark ? "text-gray-400 hover:text-white" : "text-gray-600 hover:text-gray-900"}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-colors ${isDark ? "border-[#ffffff15] text-gray-400 hover:text-white bg-[#1a1a2e]" : "border-gray-200 text-gray-600 hover:text-gray-900 bg-white"}`}>
              <Calendar className="w-4 h-4" /> This Month
            </button>
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-3 py-2 bg-[#3328bf] text-white rounded-xl text-sm font-semibold hover:bg-[#2a20a8] transition-colors">
              <Plus className="w-4 h-4" /> <span className="hidden sm:inline">New transfer</span><span className="sm:hidden">Transfer</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className={`w-8 h-8 animate-spin ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"}`} />
          </div>
        ) : (
          <>
            {/* Table — desktop */}
            <div className={`hidden md:block rounded-2xl border overflow-hidden ${cardBg}`}>
              <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: isDark ? "#ffffff10" : "#e5e7eb" }}>
                <div>
                  <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Recent activity</h3>
                  <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Showing {filtered.length} transactions</p>
                </div>
              </div>
              <div className={`grid grid-cols-5 px-5 py-3 text-xs font-semibold uppercase tracking-wider ${isDark ? "text-gray-500" : "text-gray-400"}`}>
                <span>Name</span><span>Type</span><span>Date</span><span>Status</span><span className="text-right">Amount</span>
              </div>
              <div className="divide-y" style={{ borderColor: isDark ? "#ffffff08" : "#f3f4f6" }}>
                {filtered.length === 0 ? (
                  <div className={`px-5 py-10 text-center text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>No transactions found.</div>
                ) : filtered.map((tx) => {
                  const amt = parseFloat(tx.amount);
                  const positive = amt > 0;
                  return (
                    <div key={tx.id} className={`grid grid-cols-5 px-5 py-4 items-center hover:bg-[#3328bf08] transition-colors cursor-pointer ${isDark ? "text-gray-200" : "text-gray-800"}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0 ${isDark ? "bg-[#ffffff10]" : "bg-gray-100"}`}>{tx.icon}</div>
                        <div className="min-w-0">
                          <p className={`text-sm font-semibold truncate ${isDark ? "text-white" : "text-gray-900"}`}>{tx.name}</p>
                          <p className={`text-xs truncate ${isDark ? "text-gray-500" : "text-gray-400"}`}>{tx.sub}</p>
                        </div>
                      </div>
                      <span className="text-sm">{tx.type}</span>
                      <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{formatDate(tx.createdAt)}</span>
                      <span><span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusStyle[tx.status as StatusType]}`}>{tx.status}</span></span>
                      <span className={`text-sm font-bold text-right ${positive ? "text-green-500" : isDark ? "text-gray-200" : "text-gray-800"}`}>{formatAmount(tx.amount)}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Card list — mobile */}
            <div className={`md:hidden rounded-2xl border overflow-hidden ${cardBg}`}>
              <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: isDark ? "#ffffff10" : "#e5e7eb" }}>
                <div>
                  <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Recent activity</h3>
                  <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>{filtered.length} transactions</p>
                </div>
              </div>
              <div className="divide-y" style={{ borderColor: isDark ? "#ffffff08" : "#f3f4f6" }}>
                {filtered.length === 0 ? (
                  <div className={`px-4 py-10 text-center text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>No transactions found.</div>
                ) : filtered.map((tx) => {
                  const amt = parseFloat(tx.amount);
                  const positive = amt > 0;
                  return (
                    <div key={tx.id} className="flex items-center gap-3 px-4 py-4 hover:bg-[#3328bf08] transition-colors cursor-pointer">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-base flex-shrink-0 ${isDark ? "bg-[#ffffff10]" : "bg-gray-100"}`}>{tx.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-semibold truncate ${isDark ? "text-white" : "text-gray-900"}`}>{tx.name}</p>
                        <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>{formatDate(tx.createdAt)}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className={`text-sm font-bold ${positive ? "text-green-500" : isDark ? "text-gray-200" : "text-gray-800"}`}>{formatAmount(tx.amount)}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusStyle[tx.status as StatusType]}`}>{tx.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
