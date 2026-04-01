import { useState, useEffect } from "react";
import { Lock, Smartphone, SlidersHorizontal, Plus, X, CheckCircle, Loader2, CreditCard, Wifi } from "lucide-react";
import DashboardLayout from "./DashboardLayout";
import { useUser } from "@/context/UserContext";

interface DbCard {
  id: string;
  label: string;
  lastFour: string;
  expiry: string;
  network: string;
  cardType: "virtual" | "physical";
  balance: string;
  isLocked: boolean;
  color: string;
}

const cardActivity = [
  { icon: "🍎", name: "Apple Store", sub: "Today · Debit card", amount: "-₦299.00" },
  { icon: "✈️", name: "Dana Airlines", sub: "Yesterday · Travel card", amount: "-₦620.00" },
  { icon: "☕", name: "Starbucks", sub: "Oct 22 · Debit card", amount: "-₦12.50" },
  { icon: "🛒", name: "Walmart", sub: "Oct 20 · Debit card", amount: "-₦143.00" },
];

type ActionType = "lock" | "wallet" | "controls" | "freeze" | "addcard" | null;

function ActionModal({ type, onClose, isDark, card, onLockToggle }: {
  type: ActionType;
  onClose: () => void;
  isDark: boolean;
  card?: DbCard;
  onLockToggle?: (cardId: string, newState: boolean) => void;
}) {
  const [saved, setSaved] = useState(false);
  const [toggling, setToggling] = useState(false);

  const bg = isDark ? "bg-[#1a1a2e] border-[#ffffff15] text-white" : "bg-white border-gray-200 text-gray-900";
  const inputCls = `w-full px-3 py-2.5 rounded-xl border text-sm outline-none focus:border-[#3328bf] focus:ring-2 focus:ring-[#3328bf20] ${isDark ? "bg-[#ffffff08] border-[#ffffff15] text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`;

  if (!type) return null;

  const titles: Record<string, string> = {
    lock: "Lock Physical Card",
    wallet: "Manage Digital Wallets",
    controls: "Update Card Controls",
    freeze: "Freeze Card",
    addcard: "Add New Card",
  };

  const handleLock = async () => {
    if (!card || !onLockToggle) return;
    setToggling(true);
    try {
      const res = await fetch(`/api/cards/${card.id}/lock`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isLocked: !card.isLocked }),
      });
      if (res.ok) {
        onLockToggle(card.id, !card.isLocked);
      }
    } finally {
      setToggling(false);
    }
  };

  const renderContent = () => {
    if (type === "lock" || type === "freeze") {
      const isLocked = card?.isLocked ?? false;
      return (
        <div className="flex flex-col gap-5">
          <div className={`rounded-2xl p-5 flex flex-col items-center gap-3 ${isDark ? "bg-[#ffffff08]" : "bg-gray-50"}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isLocked ? "bg-red-100" : "bg-[#3328bf10]"}`}>
              <Lock className={`w-8 h-8 ${isLocked ? "text-red-500" : "text-[#3328bf]"}`} />
            </div>
            <p className={`text-sm text-center ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              {isLocked
                ? "Your card has been locked. No new transactions can be made until you unlock it."
                : "Temporarily lock your card to prevent unauthorized transactions. You can unlock it anytime."}
            </p>
          </div>
          <button
            onClick={handleLock}
            disabled={toggling}
            className={`w-full py-3 font-bold rounded-xl transition-colors flex items-center justify-center gap-2 ${isLocked ? "bg-green-500 hover:bg-green-600 text-white" : "bg-red-500 hover:bg-red-600 text-white"} disabled:opacity-60`}
            data-testid="button-toggle-lock"
          >
            {toggling && <Loader2 className="w-4 h-4 animate-spin" />}
            {isLocked ? "Unlock Card" : "Lock Card"}
          </button>
          <button onClick={onClose} className={`w-full py-3 rounded-xl border font-semibold text-sm ${isDark ? "border-[#ffffff20] text-gray-300" : "border-gray-200 text-gray-700"}`}>
            Cancel
          </button>
        </div>
      );
    }

    if (type === "wallet") {
      return (
        <div className="flex flex-col gap-4">
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>Manage your linked digital wallets.</p>
          {[
            { name: "Apple Pay", icon: "🍎", linked: true },
            { name: "Google Pay", icon: "G", linked: false },
            { name: "Samsung Pay", icon: "S", linked: true },
          ].map((w, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? "border-[#ffffff15]" : "border-gray-200"}`}>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${isDark ? "bg-[#ffffff10]" : "bg-gray-100"}`}>{w.icon}</div>
                <span className={`font-medium text-sm ${isDark ? "text-white" : "text-gray-900"}`}>{w.name}</span>
              </div>
              <button
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${w.linked ? "bg-red-100 text-red-600 hover:bg-red-200" : "bg-[#3328bf] text-white hover:bg-[#2a20a8]"}`}
                data-testid={`button-wallet-${w.name.replace(/\s/g, "-").toLowerCase()}`}
              >
                {w.linked ? "Unlink" : "Link"}
              </button>
            </div>
          ))}
          <button onClick={onClose} className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors mt-2">Done</button>
        </div>
      );
    }

    if (type === "controls") {
      return (
        <form onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => { onClose(); setSaved(false); }, 1500); }} className="flex flex-col gap-4">
          <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>Customize where your card can be used.</p>
          {[
            { label: "Online purchases", desc: "Allow online and e-commerce transactions" },
            { label: "International transactions", desc: "Allow use outside your home country" },
            { label: "ATM withdrawals", desc: "Allow cash withdrawals" },
            { label: "Contactless payments", desc: "Allow tap-to-pay transactions" },
          ].map((ctrl, i) => (
            <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${isDark ? "border-[#ffffff15]" : "border-gray-200"}`}>
              <div className="flex-1 pr-4">
                <p className={`text-sm font-medium ${isDark ? "text-white" : "text-gray-900"}`}>{ctrl.label}</p>
                <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>{ctrl.desc}</p>
              </div>
              <button type="button" className="relative w-10 h-5 rounded-full bg-[#3328bf] flex-shrink-0" data-testid={`toggle-${i}`}>
                <div className="absolute top-0.5 left-5 w-4 h-4 rounded-full bg-white shadow" />
              </button>
            </div>
          ))}
          {saved && <p className="text-green-500 text-sm text-center font-medium flex items-center gap-2 justify-center"><CheckCircle className="w-4 h-4" /> Saved!</p>}
          <button type="submit" className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors mt-2" data-testid="button-save-controls">
            Save Controls
          </button>
        </form>
      );
    }

    if (type === "addcard") {
      return (
        <form onSubmit={(e) => { e.preventDefault(); setSaved(true); setTimeout(() => { onClose(); setSaved(false); }, 1500); }} className="flex flex-col gap-4">
          <div>
            <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Card Type</label>
            <div className="grid grid-cols-2 gap-2">
              {["Physical", "Virtual"].map((t) => (
                <button key={t} type="button" className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${t === "Physical" ? "border-[#3328bf] bg-[#3328bf10] text-[#3328bf]" : isDark ? "border-[#ffffff15] text-gray-400" : "border-gray-200 text-gray-600"}`}>
                  {t === "Physical" ? "🏦 Physical" : "💻 Virtual"}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Card Number</label>
            <input type="text" placeholder="1234 5678 9012 3456" maxLength={19} className={inputCls} required data-testid="input-new-card-number" />
          </div>
          <div>
            <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Cardholder Name</label>
            <input type="text" placeholder="Name on card" className={inputCls} required data-testid="input-cardholder-name" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Expiry</label>
              <input type="text" placeholder="MM/YY" maxLength={5} className={inputCls} required data-testid="input-new-card-expiry" />
            </div>
            <div>
              <label className={`block text-xs font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>CVV</label>
              <input type="text" placeholder="123" maxLength={4} className={inputCls} required data-testid="input-new-card-cvv" />
            </div>
          </div>
          {saved && <p className="text-green-500 text-sm text-center font-medium">Card request submitted!</p>}
          <button type="submit" className="w-full py-3 bg-[#3328bf] text-white font-bold rounded-xl hover:bg-[#2a20a8] transition-colors mt-2" data-testid="button-add-card-confirm">
            Request Card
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
          <h2 className="text-xl font-bold">{titles[type]}</h2>
          <button onClick={onClose} className={`w-8 h-8 flex items-center justify-center rounded-full ${isDark ? "hover:bg-[#ffffff10] text-gray-400" : "hover:bg-gray-100 text-gray-500"}`} data-testid="button-close-action-modal">
            <X className="w-4 h-4" />
          </button>
        </div>
        {renderContent()}
      </div>
    </div>
  );
}

const GRADIENTS = [
  "from-[#3328bf] to-[#6600ff]",
  "from-[#1a1a2e] to-[#3a3a5c]",
  "from-[#0f4c81] to-[#1a8a6e]",
  "from-[#6600ff] to-[#ff0099]",
];

export default function MyCardsPage() {
  const { user } = useUser();
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [activeModal, setActiveModal] = useState<ActionType>(null);
  const [selectedCard, setSelectedCard] = useState(0);
  const [dbCards, setDbCards] = useState<DbCard[]>([]);
  const [loadingCards, setLoadingCards] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    setLoadingCards(true);
    fetch(`/api/cards/${user.id}`)
      .then((r) => r.json())
      .then((data) => { setDbCards(Array.isArray(data) ? data : []); setLoadingCards(false); })
      .catch(() => setLoadingCards(false));
  }, [user?.id]);

  const handleLockToggle = (cardId: string, newLockedState: boolean) => {
    setDbCards((prev) => prev.map((c) => c.id === cardId ? { ...c, isLocked: newLockedState } : c));
  };

  const displayName = user ? `${user.firstName} ${user.lastName}`.trim() || user.username : "Card Holder";
  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";
  const selectedDbCard = dbCards[selectedCard];
  const totalBalance = dbCards.reduce((sum, c) => sum + parseFloat(c.balance || "0"), 0);

  return (
    <DashboardLayout searchPlaceholder="Search cards, merchants...">
      <ActionModal
        type={activeModal}
        onClose={() => setActiveModal(null)}
        isDark={isDark}
        card={selectedDbCard}
        onLockToggle={handleLockToggle}
      />

      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>My Cards</h1>
            <p className={`text-sm mt-0.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Manage your debit and credit cards, spending limits, and recurring charges.</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setActiveModal("freeze")} className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${isDark ? "border-[#ffffff20] text-gray-300 bg-[#1a1a2e] hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 bg-white hover:bg-gray-50"}`} data-testid="button-freeze-card">
              <Lock className="w-4 h-4" /> Freeze Card
            </button>
            <button onClick={() => setActiveModal("addcard")} className="flex items-center gap-2 px-4 py-2 bg-[#3328bf] text-white rounded-xl text-sm font-semibold hover:bg-[#2a20a8] transition-colors" data-testid="button-add-new-card">
              <Plus className="w-4 h-4" /> Add New Card
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left/Main */}
          <div className="lg:col-span-2 space-y-5">
            {/* Active cards */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Active cards</h3>
                <button className={`text-sm font-medium ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"} hover:opacity-80`} onClick={() => setActiveModal("wallet")}>
                  Manage wallets
                </button>
              </div>
              {loadingCards ? (
                <div className="flex items-center justify-center py-10">
                  <Loader2 className={`w-6 h-6 animate-spin ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"}`} />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dbCards.map((card, i) => (
                    <button
                      key={card.id}
                      onClick={() => setSelectedCard(i)}
                      className={`relative w-full h-48 bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} rounded-2xl p-4 text-left overflow-hidden shadow-lg transition-all hover:scale-[1.02] active:scale-[0.99] ${selectedCard === i ? "ring-2 ring-white/50 ring-offset-2 ring-offset-transparent" : ""}`}
                      data-testid={`card-item-${i}`}
                    >
                      {/* Card type badge */}
                      <span className={`absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${card.cardType === "virtual" ? "bg-[#6600ff] text-white" : "bg-white/20 text-white"}`}>
                        {card.cardType === "virtual" ? (
                          <><Wifi className="w-2.5 h-2.5" /> Virtual</>
                        ) : (
                          <><CreditCard className="w-2.5 h-2.5" /> Physical</>
                        )}
                      </span>

                      {/* Chip / NFC icon */}
                      <div className="absolute top-4 left-4 w-9 h-6 bg-white/30 rounded-md" />

                      {/* Card number */}
                      <p className="absolute bottom-14 left-4 text-white font-mono text-sm tracking-widest">✦✦✦✦ {card.lastFour}</p>

                      {/* Cardholder */}
                      <div className="absolute bottom-4 left-4">
                        <p className="text-white/60 text-[10px] tracking-widest mb-0.5">CARD HOLDER</p>
                        <p className="text-white font-bold text-xs">{displayName}</p>
                      </div>

                      {/* Expiry */}
                      <div className="absolute bottom-14 right-4 text-right">
                        <p className="text-white/60 text-[10px] tracking-widest mb-0.5">EXPIRES</p>
                        <p className="text-white font-bold text-xs">{card.expiry}</p>
                      </div>

                      {/* Network circles */}
                      <div className="absolute top-3 left-3">
                        <div className="flex gap-1">
                          <div className="w-5 h-5 rounded-full bg-white/40" />
                          <div className="w-5 h-5 rounded-full bg-white/20 -ml-2" />
                        </div>
                      </div>

                      {/* Network name */}
                      <p className="absolute bottom-4 right-4 text-white font-bold text-xs">{card.network}</p>

                      {/* Lock overlay — shown when card is locked */}
                      {card.isLocked && (
                        <div className="absolute inset-0 rounded-2xl bg-black/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-red-500/90 flex items-center justify-center shadow-lg">
                            <Lock className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-white font-black text-sm tracking-widest">LOCKED</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Card overview */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Card overview</h3>
                <span className={`text-xs font-medium ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"}`}>This month</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: "Total spend", value: "₦4,860", sub: "+12.4% vs last month", subColor: "text-green-500" },
                  { label: "Rewards earned", value: "2,480 pts", sub: "₦24.80 cashback", subColor: "text-[#3328bf]" },
                  { label: "Pending charges", value: "₦328", sub: "5 transactions pending", subColor: isDark ? "text-gray-400" : "text-gray-500" },
                ].map((stat, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${isDark ? "border-[#ffffff10]" : "border-gray-100"}`}>
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>{stat.label}</p>
                    <p className={`text-xl font-black mt-1 ${isDark ? "text-white" : "text-gray-900"}`}>{stat.value}</p>
                    <p className={`text-xs mt-1 font-medium ${stat.subColor}`}>{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Recent card activity</h3>
                <button className={`text-sm font-medium ${isDark ? "text-[#7c6ef5]" : "text-[#3328bf]"} hover:opacity-80`} data-testid="button-see-all-activity">See all</button>
              </div>
              <div className="space-y-3">
                {cardActivity.map((act, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${isDark ? "hover:bg-[#ffffff05]" : "hover:bg-gray-50"} transition-colors`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base ${isDark ? "bg-[#ffffff10]" : "bg-gray-100"}`}>{act.icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{act.name}</p>
                      <p className={`text-xs ${isDark ? "text-gray-500" : "text-gray-400"}`}>{act.sub}</p>
                    </div>
                    <span className="text-sm font-bold text-red-500">{act.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel */}
          <div className="space-y-5">
            {/* Card balance */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Card balance</h3>
              </div>
              <div className={`rounded-xl p-4 mb-4 ${isDark ? "bg-[#3328bf15]" : "bg-[#f0f0ff]"}`}>
                <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                  {selectedDbCard ? `${selectedDbCard.label} (••••${selectedDbCard.lastFour})` : "Selected card balance"}
                </p>
                <p className="text-3xl font-black text-[#3328bf] mt-1">
                  ₦{selectedDbCard ? parseFloat(selectedDbCard.balance).toLocaleString("en-NG", { minimumFractionDigits: 2 }) : "0.00"}
                </p>
                {dbCards.length > 1 && (
                  <p className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
                    Total across all cards: ₦{totalBalance.toLocaleString("en-NG", { minimumFractionDigits: 2 })}
                  </p>
                )}
              </div>
              <div className={`rounded-xl p-4 ${isDark ? "border border-[#ffffff10]" : "border border-gray-100"}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-xs ${isDark ? "text-gray-400" : "text-gray-500"}`}>Card network</p>
                    <p className={`text-xl font-black mt-1 ${isDark ? "text-white" : "text-gray-900"}`}>{selectedDbCard?.network ?? "—"}</p>
                    <p className={`text-xs mt-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>Expires {selectedDbCard?.expiry ?? "—"}</p>
                  </div>
                  {selectedDbCard && (
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${selectedDbCard.cardType === "virtual" ? "bg-[#6600ff] text-white" : isDark ? "bg-white/10 text-gray-300" : "bg-gray-100 text-gray-600"}`}>
                      {selectedDbCard.cardType === "virtual" ? "Virtual" : "Physical"}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className={`rounded-2xl border p-5 ${cardBg}`}>
              <h3 className={`font-bold mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>Quick actions</h3>
              <div className="space-y-2">
                {[
                  { icon: Lock, label: "Lock / Freeze card", sub: "Temporarily disable card transactions", action: "lock" as ActionType },
                  { icon: Smartphone, label: "Manage digital wallets", sub: "Apple Pay, Google Pay, and more...", action: "wallet" as ActionType },
                  { icon: SlidersHorizontal, label: "Update controls", sub: "Travel notice, merchant categories...", action: "controls" as ActionType },
                ].map((qa, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveModal(qa.action)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all hover:border-[#3328bf] ${isDark ? "border-[#ffffff10] hover:bg-[#3328bf08]" : "border-gray-200 hover:bg-[#3328bf08]"}`}
                    data-testid={`button-quick-action-${i}`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-[#3328bf20]" : "bg-[#3328bf10]"}`}>
                      <qa.icon className="w-4 h-4 text-[#3328bf]" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold ${isDark ? "text-white" : "text-gray-900"}`}>{qa.label}</p>
                      <p className={`text-xs truncate ${isDark ? "text-gray-500" : "text-gray-400"}`}>{qa.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
