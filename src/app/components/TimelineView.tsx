import { motion } from "motion/react";
import { Clock } from "lucide-react";
import type { TimelineEvent } from "../api/mockApi";

interface TimelineViewProps {
  events: TimelineEvent[];
}

export function TimelineView({ events }: TimelineViewProps) {
  if (!events || events.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="bg-white rounded-2xl p-5 mb-6 border border-charcoal/5 shadow-sm"
    >
      <div className="flex items-center gap-2 mb-6">
        <Clock className="w-4 h-4 text-teal" />
        <h2 className="text-base font-[var(--font-serif)] text-charcoal font-semibold">
          Content Timeline
        </h2>
      </div>

      <div className="relative pl-4 space-y-6 before:absolute before:inset-y-2 before:left-[21px] before:w-[2px] before:bg-charcoal/10">
        {events.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="relative pl-6"
          >
            {/* Timeline Marker */}
            <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-white border-2 border-teal z-10" />
            
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-teal tracking-wide mb-1">
                {item.date}
              </span>
              <span className="text-sm text-charcoal/80 leading-relaxed">
                {item.event}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
