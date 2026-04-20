import { useEffect, useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Check } from "lucide-react";
import { analyzeContent, getAnalysisSteps } from "../api/mockApi";
import type { AnalysisResult } from "../api/mockApi";

export function AnalysisScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const steps = getAnalysisSteps();

  const runAnalysis = useCallback(async () => {
    const inputText = location.state?.text || "sample content";

    // Start the step animation
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 850);

    try {
      const analysisResult = await analyzeContent(inputText);
      setResult(analysisResult);
      clearInterval(stepInterval);

      // Brief pause to show final step, then navigate
      setTimeout(() => {
        navigate(`/result/${analysisResult.status.toLowerCase()}`, {
          state: {
            type: location.state?.type,
            result: analysisResult,
          },
        });
      }, 600);
    } catch {
      clearInterval(stepInterval);
      navigate("/home");
    }
  }, [location.state, navigate, steps.length]);

  useEffect(() => {
    runAnalysis();
  }, [runAnalysis]);

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-cream">
      {/* Shield Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-28 h-28 mb-12"
      >
        {/* Rotating border */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-charcoal/10"
          animate={{ rotate: 360 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-teal rounded-full" />
        </motion.div>

        {/* Inner pulsing ring */}
        <motion.div
          className="absolute inset-4 rounded-full bg-teal/5"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-16 h-16 bg-charcoal rounded-2xl flex items-center justify-center"
            animate={{
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Shield className="w-8 h-8 text-teal" strokeWidth={1.5} />
          </motion.div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl font-[var(--font-serif)] text-charcoal mb-2 text-center"
      >
        Analyzing Content
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-sm text-charcoal/40 mb-12 text-center"
      >
        Verifying against trusted sources
      </motion.p>

      {/* Steps */}
      <div className="w-full max-w-xs space-y-3">
        <AnimatePresence mode="popLayout">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-white border border-teal/20 shadow-sm"
                    : isCompleted
                      ? "bg-white/60 border border-charcoal/5"
                      : "bg-charcoal/[0.02] border border-transparent opacity-40"
                }`}
              >
                {/* Step indicator */}
                <div
                  className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    isCompleted
                      ? "bg-verified"
                      : isActive
                        ? "bg-charcoal"
                        : "bg-charcoal/10"
                  }`}
                >
                  {isCompleted ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Check className="w-3.5 h-3.5 text-white" />
                    </motion.div>
                  ) : (
                    <span
                      className={`text-xs font-medium ${
                        isActive ? "text-white" : "text-charcoal/30"
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                </div>

                {/* Step text */}
                <span
                  className={`text-sm flex-1 ${
                    isActive || isCompleted
                      ? "text-charcoal/80"
                      : "text-charcoal/30"
                  }`}
                >
                  {step.text}
                </span>

                {/* Active indicator dots */}
                {isActive && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1 h-1 bg-teal rounded-full"
                        animate={{
                          opacity: [0.3, 1, 0.3],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-xs mt-8"
      >
        <div className="h-1 bg-charcoal/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-teal rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <p className="text-center text-[11px] text-charcoal/30 mt-3 tracking-wide">
          {Math.round(progress)}% Complete
        </p>
      </motion.div>
    </div>
  );
}
