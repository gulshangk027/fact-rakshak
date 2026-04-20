import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  FileText,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import type { AnalysisResult } from "../api/mockApi";

export function DetailScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result as AnalysisResult | undefined;

  const analysisPoints = result?.analysisSteps || [
    "Reverse image search found 3 matching sources from verified news outlets",
    "Timeline analysis shows content dates back to earlier events",
    "Geolocation data matches the claimed location within 95% confidence",
    "Detected content editing — frame appears to be from different source",
    "Audio analysis shows no signs of deepfake or voice manipulation",
  ];

  const metadata = [
    {
      label: "Content Type",
      value: "Image / Screenshot",
    },
    {
      label: "Detected Date",
      value: result?.detectedDate || "April 19, 2026",
    },
    {
      label: "Location",
      value: result?.location || "Mumbai, Maharashtra",
    },
    {
      label: "Confidence",
      value: `${result?.confidence || 85}%`,
    },
    {
      label: "Processing Time",
      value: "3.2 seconds",
    },
  ];

  return (
    <div className="min-h-screen px-5 pb-28 pt-6 bg-cream">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-charcoal/40 hover:text-charcoal/70 transition-colors mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Results</span>
        </button>
        <h1 className="text-2xl font-[var(--font-serif)] text-charcoal">
          Detailed Analysis
        </h1>
        <p className="text-sm text-charcoal/40 mt-1">
          Full breakdown of our verification process
        </p>
      </motion.div>

      {/* Status Overview */}
      {result && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`rounded-xl p-4 mb-6 border ${
            result.status === "Verified"
              ? "bg-verified-bg border-verified-border"
              : result.status === "Fake"
                ? "bg-fake-bg border-fake-border"
                : "bg-misleading-bg border-misleading-border"
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                result.status === "Verified"
                  ? "bg-verified"
                  : result.status === "Fake"
                    ? "bg-fake"
                    : "bg-misleading"
              }`}
            >
              {result.status === "Verified" ? (
                <CheckCircle2 className="w-5 h-5 text-white" />
              ) : result.status === "Fake" ? (
                <AlertCircle className="w-5 h-5 text-white" />
              ) : (
                <AlertCircle className="w-5 h-5 text-white" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-charcoal">
                Verdict: {result.status}
              </p>
              <p className="text-xs text-charcoal/50">
                {result.confidence}% confidence score
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Metadata Section */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl p-5 mb-5 border border-charcoal/5"
      >
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-4 h-4 text-teal" />
          <h2 className="text-base font-[var(--font-serif)] text-charcoal">
            Content Metadata
          </h2>
        </div>

        <div className="space-y-0">
          {metadata.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              className={`flex justify-between items-center py-3 ${
                index < metadata.length - 1
                  ? "border-b border-charcoal/5"
                  : ""
              }`}
            >
              <span className="text-sm text-charcoal/40">{item.label}</span>
              <span className="text-sm font-medium text-charcoal/80">
                {item.value}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Analysis Points */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl p-5 mb-5 border border-charcoal/5"
      >
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-bronze" />
          <h2 className="text-base font-[var(--font-serif)] text-charcoal">
            AI Analysis Summary
          </h2>
        </div>

        <div className="space-y-3">
          {analysisPoints.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 + index * 0.08 }}
              className="flex items-start gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 flex-shrink-0" />
              <p className="text-sm text-charcoal/60 leading-relaxed">
                {point}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Location Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-charcoal/[0.03] rounded-xl p-5 border border-charcoal/5"
      >
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-bronze mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-charcoal/70 mb-1">
              Geolocation Analysis
            </h3>
            <p className="text-[13px] text-charcoal/40 leading-relaxed">
              The content's claimed location was cross-referenced against
              available geospatial metadata. Results indicate a{" "}
              {result?.confidence || 85}% match with the reported location.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
