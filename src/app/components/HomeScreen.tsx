import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import {
  Search,
  Image,
  FileText,
  Shield,
  Clock,
  ChevronRight,
  Upload,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../context/AuthContext";

export function HomeScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user } = useAuth();
  const [claimText, setClaimText] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = (type: string) => {
    if (type === "text" && !claimText.trim()) return;
    navigate("/analysis", { state: { type, text: claimText } });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      navigate("/analysis", { state: { type: "image", fileName: file.name } });
    }
  };

  const recentChecks = [
    {
      id: 1,
      text: "Viral video of flood in Mumbai",
      status: "Verified",
      time: "2 hours ago",
    },
    {
      id: 2,
      text: "News about new government policy",
      status: "Fake",
      time: "5 hours ago",
    },
    {
      id: 3,
      text: "Celebrity statement screenshot",
      status: "Misleading",
      time: "Yesterday",
    },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Verified":
        return "bg-verified-bg text-verified border-verified-border";
      case "Fake":
        return "bg-fake-bg text-fake border-fake-border";
      case "Misleading":
        return "bg-misleading-bg text-misleading border-misleading-border";
      default:
        return "bg-warm-white text-charcoal";
    }
  };

  return (
    <div className="min-h-screen px-5 pb-28 pt-6">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-charcoal flex items-center justify-center">
            <Shield className="w-5 h-5 text-teal" strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-2xl text-charcoal font-[var(--font-serif)]">
              FactRakshak
            </h1>
            <p className="text-xs text-charcoal/40 tracking-widest uppercase">
              Truth Guardian
            </p>
          </div>
        </div>
      </motion.header>

      {/* Main Input Section */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-10"
      >
        <h2 className="text-lg text-charcoal/70 font-[var(--font-serif)] mb-5 leading-snug">
          {t("pasteClaim").split(" or ")[0]} or
          <br />
          {t("pasteClaim").split(" or ")[1]}
        </h2>

        {/* Text Input */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-4 w-4.5 h-4.5 text-charcoal/25" />
          <textarea
            id="claim-input"
            placeholder={t("pasteClaim") + "..."}
            value={claimText}
            onChange={(e) => setClaimText(e.target.value)}
            rows={3}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-charcoal/8 focus:border-teal/40 focus:ring-1 focus:ring-teal/20 focus:outline-none text-charcoal text-sm placeholder-charcoal/30 resize-none transition-all duration-200"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.button
            id="upload-image-btn"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-2.5 py-3.5 bg-white border border-charcoal/8 rounded-xl text-charcoal/70 hover:border-teal/30 hover:text-teal transition-all duration-200 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span className="text-sm font-medium">{t("uploadImage")}</span>
          </motion.button>

          <motion.button
            id="analyze-text-btn"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleAnalyze("text")}
            disabled={!claimText.trim()}
            className="flex-1 flex items-center justify-center gap-2.5 py-3.5 bg-charcoal rounded-xl text-off-white hover:bg-charcoal-light disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span className="text-sm font-medium">{t("analyzeText")}</span>
          </motion.button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileUpload}
        />
      </motion.section>

      {/* Divider */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex-1 h-px bg-charcoal/6" />
        <span className="text-[11px] text-charcoal/25 uppercase tracking-widest font-medium">
          Recent
        </span>
        <div className="flex-1 h-px bg-charcoal/6" />
      </div>

      {/* Recent Checks */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-charcoal/30" />
          <h3 className="text-sm font-medium text-charcoal/50">
            {t("recentChecks")}
          </h3>
        </div>

        <div className="space-y-2.5">
          {recentChecks.map((check, index) => (
            <motion.div
              key={check.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.08 }}
              whileHover={{ x: 2 }}
              onClick={() =>
                navigate(`/result/${check.status.toLowerCase()}`, {
                  state: { text: check.text },
                })
              }
              className="group bg-white rounded-xl px-4 py-3.5 border border-charcoal/5 hover:border-charcoal/10 transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-charcoal/80 line-clamp-1 mb-1">
                    {check.text}
                  </p>
                  <p className="text-[11px] text-charcoal/30">{check.time}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${getStatusStyle(check.status)}`}
                  >
                    {check.status}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-charcoal/15 group-hover:text-charcoal/30 transition-colors" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Quick Tip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 bg-charcoal/[0.03] rounded-xl p-5 border border-charcoal/5"
      >
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-bronze/10 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Image className="w-4 h-4 text-bronze" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-charcoal/70 mb-1">
              {t("proTip")}
            </h4>
            <p className="text-[13px] text-charcoal/40 leading-relaxed">
              {t("proTipDesc")}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
