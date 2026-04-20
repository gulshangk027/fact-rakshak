import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Shield } from "lucide-react";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 2800);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-charcoal relative overflow-hidden">
      {/* Subtle ambient circles */}
      <motion.div
        className="absolute top-24 -left-8 w-48 h-48 rounded-full opacity-[0.04] bg-teal"
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full opacity-[0.03] bg-bronze"
        animate={{
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Shield Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 18,
          delay: 0.15,
        }}
        className="relative mb-10"
      >
        <div className="w-20 h-20 rounded-2xl bg-teal/10 border border-teal/20 flex items-center justify-center">
          <Shield className="w-10 h-10 text-teal" strokeWidth={1.5} />
        </div>
      </motion.div>

      {/* App Name */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="text-4xl font-bold text-off-white tracking-tight font-[var(--font-serif)]"
      >
        FactRakshak
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="mt-3 text-base text-off-white/50 tracking-wide"
      >
        Truth, verified.
      </motion.p>

      {/* Minimal loading line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-14 w-16 h-[2px] bg-charcoal-mid rounded-full overflow-hidden"
      >
        <motion.div
          className="h-full bg-teal/60 rounded-full"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </div>
  );
}
