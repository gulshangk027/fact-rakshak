import { useState } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Search,
  Calendar,
  Trash2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export function HistoryScreen() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [filter, setFilter] = useState<
    "all" | "verified" | "fake" | "misleading"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");

  const historyItems = [
    {
      id: 1,
      text: "Viral video showing flood in Mumbai streets",
      status: "verified",
      date: "2 hours ago",
      confidence: 92,
      type: "video",
    },
    {
      id: 2,
      text: "News article about new government policy on education",
      status: "fake",
      date: "5 hours ago",
      confidence: 88,
      type: "text",
    },
    {
      id: 3,
      text: "Celebrity statement screenshot on social media",
      status: "misleading",
      date: "Yesterday",
      confidence: 85,
      type: "image",
    },
    {
      id: 4,
      text: "Breaking news about scientific discovery",
      status: "verified",
      date: "Yesterday",
      confidence: 94,
      type: "text",
    },
    {
      id: 5,
      text: "Image claiming to show rare natural phenomenon",
      status: "fake",
      date: "2 days ago",
      confidence: 91,
      type: "image",
    },
    {
      id: 6,
      text: "Video of political speech with controversial claims",
      status: "misleading",
      date: "3 days ago",
      confidence: 87,
      type: "video",
    },
    {
      id: 7,
      text: "Health tip shared on WhatsApp groups",
      status: "fake",
      date: "4 days ago",
      confidence: 89,
      type: "text",
    },
  ];

  const filteredItems = historyItems.filter((item) => {
    const matchesFilter = filter === "all" || item.status === filter;
    const matchesSearch = item.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "verified":
        return {
          icon: CheckCircle2,
          color: "text-verified",
          bg: "bg-verified-bg",
          border: "border-verified-border",
          label: "Verified",
        };
      case "fake":
        return {
          icon: XCircle,
          color: "text-fake",
          bg: "bg-fake-bg",
          border: "border-fake-border",
          label: "Fake",
        };
      case "misleading":
        return {
          icon: AlertTriangle,
          color: "text-misleading",
          bg: "bg-misleading-bg",
          border: "border-misleading-border",
          label: "Misleading",
        };
      default:
        return {
          icon: CheckCircle2,
          color: "text-verified",
          bg: "bg-verified-bg",
          border: "border-verified-border",
          label: "Verified",
        };
    }
  };

  const filterButtons = [
    { value: "all", label: "All" },
    { value: "verified", label: "Verified" },
    { value: "fake", label: "Fake" },
    { value: "misleading", label: "Misleading" },
  ];

  return (
    <div className="min-h-screen px-5 pb-28 pt-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-[var(--font-serif)] text-charcoal mb-1">
          {t("dashboard")}
        </h1>
        <p className="text-sm text-charcoal/40">
          {user ? `Welcome back, ${user.name}` : "Your fact-check results"}
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-charcoal/25" />
          <input
            id="history-search"
            type="text"
            placeholder="Search history…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-charcoal/8 focus:border-teal/40 focus:ring-1 focus:ring-teal/20 focus:outline-none text-sm text-charcoal placeholder-charcoal/25 transition-all duration-200"
          />
        </div>
      </motion.div>

      {/* Filter Chips */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-6 flex items-center gap-2 overflow-x-auto pb-1"
      >
        {filterButtons.map((btn) => (
          <motion.button
            key={btn.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(btn.value as typeof filter)}
            className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 border cursor-pointer ${
              filter === btn.value
                ? "bg-charcoal text-off-white border-charcoal"
                : "bg-white text-charcoal/50 border-charcoal/8 hover:border-charcoal/15"
            }`}
          >
            {btn.label}
          </motion.button>
        ))}
      </motion.div>

      {/* History List */}
      <div className="space-y-2.5">
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Search className="w-10 h-10 text-charcoal/10 mx-auto mb-3" />
            <p className="text-sm text-charcoal/30">No results found</p>
          </motion.div>
        ) : (
          filteredItems.map((item, index) => {
            const statusConfig = getStatusConfig(item.status);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.04 }}
                whileHover={{ x: 2 }}
                onClick={() =>
                  navigate(`/result/${item.status}`, {
                    state: { text: item.text },
                  })
                }
                className="bg-white rounded-xl p-4 border border-charcoal/5 hover:border-charcoal/10 transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-charcoal/75 mb-2 line-clamp-2 leading-relaxed">
                      {item.text}
                    </p>
                    <div className="flex items-center gap-2.5 text-[11px] text-charcoal/30">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                      <span>·</span>
                      <span className="capitalize">{item.type}</span>
                      <span>·</span>
                      <span>{item.confidence}%</span>
                    </div>
                  </div>

                  {/* Status + Delete */}
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${statusConfig.bg} ${statusConfig.color} ${statusConfig.border}`}
                    >
                      {statusConfig.label}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="text-charcoal/10 hover:text-fake transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Stats Footer */}
      {filteredItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-charcoal/[0.03] rounded-xl p-5 border border-charcoal/5"
        >
          <h3 className="text-sm font-medium text-charcoal/50 mb-3 font-[var(--font-serif)]">
            Your Stats
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-xl font-semibold text-charcoal font-[var(--font-serif)]">
                {historyItems.length}
              </div>
              <div className="text-[11px] text-charcoal/30 mt-0.5">
                Total
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-verified font-[var(--font-serif)]">
                {historyItems.filter((i) => i.status === "verified").length}
              </div>
              <div className="text-[11px] text-charcoal/30 mt-0.5">
                Verified
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-fake font-[var(--font-serif)]">
                {historyItems.filter((i) => i.status === "fake").length}
              </div>
              <div className="text-[11px] text-charcoal/30 mt-0.5">
                Fake
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
