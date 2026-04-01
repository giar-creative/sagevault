import { useState } from "react";
import { Bell, ArrowDownLeft, ArrowUpRight, CreditCard, Shield, Gift, CheckCircle, X } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

type NotifCategory = "All" | "Transactions" | "Security" | "Promotions";

interface Notification {
  id: number;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  title: string;
  message: string;
  time: string;
  category: Omit<NotifCategory, "All">;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    icon: ArrowDownLeft,
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600",
    title: "Money Received",
    message: "You received ₦4,500.00 from Salary Deposit (October Payroll).",
    time: "2 minutes ago",
    category: "Transactions",
    read: false,
  },
  {
    id: 2,
    icon: Shield,
    iconBg: "bg-red-100 dark:bg-red-900/30",
    iconColor: "text-red-600",
    title: "Security Alert",
    message: "New login detected from Lagos, Nigeria. If this wasn't you, please secure your account.",
    time: "1 hour ago",
    category: "Security",
    read: false,
  },
  {
    id: 3,
    icon: ArrowUpRight,
    iconBg: "bg-blue-100 dark:bg-blue-900/30",
    iconColor: "text-blue-600",
    title: "Transfer Successful",
    message: "Your transfer of ₦1,299.00 to Alex has been completed successfully.",
    time: "3 hours ago",
    category: "Transactions",
    read: false,
  },
  {
    id: 4,
    icon: CreditCard,
    iconBg: "bg-[#3328bf15] dark:bg-[#3328bf30]",
    iconColor: "text-[#3328bf]",
    title: "Card Activity",
    message: "Your Visa card ending in 4589 was used for a purchase of ₦15.99 at Netflix.",
    time: "Yesterday",
    category: "Transactions",
    read: true,
  },
  {
    id: 5,
    icon: Gift,
    iconBg: "bg-purple-100 dark:bg-purple-900/30",
    iconColor: "text-purple-600",
    title: "Cashback Earned",
    message: "Congratulations! You've earned ₦2,480 cashback this month. Redeem in your rewards dashboard.",
    time: "2 days ago",
    category: "Promotions",
    read: true,
  },
  {
    id: 6,
    icon: Shield,
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600",
    title: "PIN Changed",
    message: "Your account PIN was successfully updated. If you didn't make this change, contact support immediately.",
    time: "3 days ago",
    category: "Security",
    read: true,
  },
  {
    id: 7,
    icon: ArrowDownLeft,
    iconBg: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600",
    title: "Client Payment Received",
    message: "₦3,200.00 from a freelance project is now pending clearance in your account.",
    time: "4 days ago",
    category: "Transactions",
    read: true,
  },
  {
    id: 8,
    icon: Gift,
    iconBg: "bg-orange-100 dark:bg-orange-900/30",
    iconColor: "text-orange-600",
    title: "Special Offer",
    message: "Transfer to any Access Bank account this weekend and get zero transaction fees. Limited time only!",
    time: "5 days ago",
    category: "Promotions",
    read: true,
  },
];

export default function NotificationsPage() {
  const [isDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [category, setCategory] = useState<NotifCategory>("All");
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const cardBg = isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200";

  const filtered = category === "All"
    ? notifications
    : notifications.filter((n) => n.category === category);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const dismiss = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <DashboardLayout searchPlaceholder="Search notifications...">
      <div className="p-4 md:p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h1 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>Notifications</h1>
            <p className={`text-sm mt-0.5 ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All caught up!"}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${isDark ? "border-[#ffffff20] text-gray-300 hover:bg-[#ffffff08]" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
              data-testid="button-mark-all-read"
            >
              <CheckCircle className="w-4 h-4 text-[#3328bf]" />
              Mark all as read
            </button>
          )}
        </div>

        {/* Category filter */}
        <div className={`flex items-center rounded-xl border p-1 gap-1 w-fit ${isDark ? "bg-[#1a1a2e] border-[#ffffff10]" : "bg-white border-gray-200"}`}>
          {(["All", "Transactions", "Security", "Promotions"] as NotifCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 md:px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                category === cat
                  ? "bg-[#3328bf] text-white"
                  : isDark
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
              data-testid={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Notification list */}
        <div className={`rounded-2xl border overflow-hidden ${cardBg}`}>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center ${isDark ? "bg-[#ffffff08]" : "bg-gray-100"}`}>
                <Bell className={`w-7 h-7 ${isDark ? "text-gray-500" : "text-gray-400"}`} />
              </div>
              <p className={`text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-500"}`}>No notifications here</p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: isDark ? "#ffffff08" : "#f3f4f6" }}>
              {filtered.map((notif) => (
                <div
                  key={notif.id}
                  className={`flex items-start gap-4 px-5 py-4 transition-colors hover:bg-[#3328bf05] cursor-pointer ${!notif.read ? (isDark ? "bg-[#3328bf08]" : "bg-[#f5f4ff]") : ""}`}
                  onClick={() => markRead(notif.id)}
                  data-testid={`notif-item-${notif.id}`}
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${notif.iconBg}`}>
                    <notif.icon className={`w-5 h-5 ${notif.iconColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className={`text-sm font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{notif.title}</p>
                      {!notif.read && (
                        <span className="w-2 h-2 rounded-full bg-[#3328bf] flex-shrink-0" />
                      )}
                    </div>
                    <p className={`text-sm mt-0.5 leading-relaxed ${isDark ? "text-gray-400" : "text-gray-600"}`}>{notif.message}</p>
                    <p className={`text-xs mt-1.5 font-medium ${isDark ? "text-gray-600" : "text-gray-400"}`}>{notif.time}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); dismiss(notif.id); }}
                    className={`w-7 h-7 flex items-center justify-center rounded-full flex-shrink-0 transition-colors ${isDark ? "hover:bg-[#ffffff10] text-gray-500" : "hover:bg-gray-100 text-gray-400"}`}
                    data-testid={`button-dismiss-${notif.id}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
