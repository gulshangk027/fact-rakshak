import { useParams, useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ExternalLink,
  ArrowLeft,
  Share2,
  BookOpen,
} from "lucide-react";
import type { AnalysisResult } from "../api/mockApi";
import { useLanguage } from "../context/LanguageContext";
import { ResultExplanation } from "./ResultExplanation";
import { TimelineView } from "./TimelineView";

export function ResultScreen() {
  const { type } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  // Use result from API if available, otherwise use defaults
  const apiResult = location.state?.result as AnalysisResult | undefined;

  const resultConfig = {
    verified: {
      icon: CheckCircle2,
      bgColor: "bg-verified-bg",
      borderColor: "border-verified-border",
      textColor: "text-verified",
      accentBg: "bg-verified",
      label: t("verified"),
      title: "Content is Authentic",
      explanationTitle: t("whyVerified"),
      description:
        apiResult?.summary ||
        "This content has been verified as authentic. Our AI found matching sources from trusted news outlets and verified the timeline.",
      confidence: apiResult?.confidence || 92,
    },
    fake: {
      icon: XCircle,
      bgColor: "bg-fake-bg",
      borderColor: "border-fake-border",
      textColor: "text-fake",
      accentBg: "bg-fake",
      label: t("fake"),
      title: "Content is Fabricated",
      explanationTitle: t("whyFake"),
      description:
        apiResult?.summary ||
        "This content has been identified as fake or fabricated. We found inconsistencies in sources, timeline, and factual information.",
      confidence: apiResult?.confidence || 88,
    },
    misleading: {
      icon: AlertTriangle,
      bgColor: "bg-misleading-bg",
      borderColor: "border-misleading-border",
      textColor: "text-misleading",
      accentBg: "bg-misleading",
      label: t("misleading"),
      title: "Context is Altered",
      explanationTitle: t("whyMisleading"),
      description:
        apiResult?.summary ||
        "This content contains partially true information but is presented in a misleading way. Context may be missing or altered.",
      confidence: apiResult?.confidence || 78,
    },
  };

  const config =
    resultConfig[type as keyof typeof resultConfig] || resultConfig.verified;
  const IconComponent = config.icon;

  const sources = apiResult?.sources || [
    {
      title: "Reuters Fact Check",
      link: "https://reuters.com/fact-check",
      publisher: "Reuters",
    },
    {
      title: "BBC Reality Check",
      link: "https://bbc.com/reality-check",
      publisher: "BBC News",
    },
    {
      title: "The Hindu Verification",
      link: "https://thehindu.com",
      publisher: "The Hindu",
    },
  ];

  return (
    <div className="min-h-screen px-5 pb-28 pt-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <button
          id="back-to-home-btn"
          onClick={() => navigate("/home")}
          className="flex items-center gap-2 text-charcoal/40 hover:text-charcoal/70 transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </button>
      </motion.div>

      {/* Result Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className={`${config.bgColor} ${config.borderColor} border rounded-2xl p-6 mb-6`}
      >
        {/* Icon + Label */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
          className="flex flex-col items-center mb-5"
        >
          <div
            className={`${config.accentBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-4`}
          >
            <IconComponent className="w-8 h-8 text-white" strokeWidth={2} />
          </div>

          <span
            className={`inline-block px-4 py-1.5 ${config.textColor} font-semibold text-sm rounded-lg bg-white/80 border ${config.borderColor}`}
          >
            {config.label}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-xl font-[var(--font-serif)] text-charcoal text-center mb-3"
        >
          {config.title}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-sm text-charcoal/60 text-center leading-relaxed mb-6"
        >
          {config.description}
        </motion.p>

        {/* Confidence Score */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-xl p-4"
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-medium text-charcoal/50 uppercase tracking-wider">
              Confidence
            </span>
            <span className="text-xl font-semibold text-charcoal font-[var(--font-serif)]">
              {config.confidence}%
            </span>
          </div>
          <div className="h-2 bg-charcoal/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${config.confidence}%` }}
              transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
              className={`h-full ${config.accentBg} rounded-full`}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Why is this Fake/Verified/Misleading? */}
      {apiResult && (
        <ResultExplanation 
          status={apiResult.status} 
          reasons={apiResult.reasons} 
          title={config.explanationTitle} 
        />
      )}

      {/* Content Timeline */}
      {apiResult && (
        <TimelineView events={apiResult.timeline} />
      )}

      {/* Sources Section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="bg-white rounded-2xl p-5 mb-6 border border-charcoal/5"
      >
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-teal" />
          <h2 className="text-base font-[var(--font-serif)] text-charcoal">
            Sources
          </h2>
        </div>

        <div className="space-y-2">
          {sources.map((source, index) => (
            <motion.a
              key={index}
              href={source.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65 + index * 0.08 }}
              whileHover={{ x: 3 }}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-cream transition-all duration-200 group border border-transparent hover:border-charcoal/5"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-9 h-9 bg-charcoal rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-off-white text-xs font-semibold">
                    {source.publisher?.charAt(0) ||
                      source.title.charAt(0)}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-charcoal/80 truncate">
                    {source.title}
                  </p>
                  <p className="text-[11px] text-charcoal/30">
                    {source.publisher || "News Source"}
                  </p>
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-charcoal/15 group-hover:text-teal transition-colors flex-shrink-0 ml-2" />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="space-y-3"
      >
        <button
          id="view-detail-btn"
          onClick={() => navigate("/detail", { state: { result: apiResult } })}
          className="w-full bg-charcoal text-off-white py-3.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-charcoal-light transition-colors duration-200 cursor-pointer"
        >
          View Full Analysis
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            id="share-btn"
            className="bg-white border border-charcoal/8 text-charcoal/60 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:border-charcoal/15 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
          <button
            id="new-check-btn"
            onClick={() => navigate("/home")}
            className="bg-white border border-charcoal/8 text-charcoal/60 py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:border-teal/30 hover:text-teal transition-colors cursor-pointer"
          >
            New Check
          </button>
        </div>
      </motion.div>
    </div>
  );
}
