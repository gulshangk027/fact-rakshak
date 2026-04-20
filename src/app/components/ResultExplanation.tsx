import { motion } from "motion/react";
import { Info, HelpCircle } from "lucide-react";

interface ResultExplanationProps {
  status: "Verified" | "Fake" | "Misleading";
  reasons: string[];
  title: string;
}

export function ResultExplanation({ status, reasons, title }: ResultExplanationProps) {
  if (!reasons || reasons.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-white rounded-2xl p-5 mb-6 border border-charcoal/5 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-4">
        <HelpCircle className="w-4 h-4 text-bronze" />
        <h2 className="text-base font-[var(--font-serif)] text-charcoal font-semibold">
          {title}
        </h2>
      </div>

      <div className="space-y-3">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-charcoal/[0.02] border border-charcoal/5"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-teal mt-2 flex-shrink-0" />
            <p className="text-sm text-charcoal/80 leading-relaxed">
              {reason}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
