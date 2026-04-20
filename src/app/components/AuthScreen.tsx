import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Shield, Mail, Lock, User as UserIcon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export function AuthScreen() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) return;
    
    // Mock login
    login({ name: isLogin ? email.split('@')[0] : name, email });
    navigate("/home");
  };

  return (
    <div className="min-h-screen px-5 flex flex-col items-center justify-center bg-cream">
      {/* Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        className="w-16 h-16 rounded-2xl bg-charcoal flex items-center justify-center mb-6 shadow-xl shadow-charcoal/10"
      >
        <Shield className="w-8 h-8 text-teal" strokeWidth={1.5} />
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl font-bold text-charcoal font-[var(--font-serif)] mb-2">
          {isLogin ? t("welcome") : t("createAccount")}
        </h1>
        <p className="text-sm text-charcoal/50">
          FactRakshak — Truth, verified.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4"
      >
        <AnimatePresence mode="wait">
          {!isLogin && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="relative"
            >
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-charcoal/30" />
              <input
                type="text"
                placeholder={t("name")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-charcoal/10 focus:border-teal/50 focus:ring-1 focus:ring-teal/30 focus:outline-none text-charcoal text-sm placeholder-charcoal/30 transition-all duration-200"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-charcoal/30" />
          <input
            type="email"
            placeholder={t("email")}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-charcoal/10 focus:border-teal/50 focus:ring-1 focus:ring-teal/30 focus:outline-none text-charcoal text-sm placeholder-charcoal/30 transition-all duration-200"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-charcoal/30" />
          <input
            type="password"
            placeholder={t("password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white border border-charcoal/10 focus:border-teal/50 focus:ring-1 focus:ring-teal/30 focus:outline-none text-charcoal text-sm placeholder-charcoal/30 transition-all duration-200"
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 py-3.5 bg-charcoal rounded-xl text-off-white font-medium text-sm hover:bg-charcoal-light transition-colors duration-200 shadow-lg shadow-charcoal/10"
        >
          {isLogin ? t("login") : t("signup")}
        </button>
      </motion.form>

      {/* Toggle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-8 text-sm text-charcoal/60"
      >
        {isLogin ? t("noAccount") : t("hasAccount")}{" "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="font-semibold text-teal hover:text-teal-dark transition-colors"
        >
          {isLogin ? t("signup") : t("login")}
        </button>
      </motion.p>
    </div>
  );
}
