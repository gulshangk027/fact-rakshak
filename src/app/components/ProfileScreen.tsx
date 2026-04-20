
import { useState } from "react";
import { motion } from "motion/react";
import {
  User,
  Globe,
  Moon,
  Sun,
  Info,
  Shield,
  Bell,
  HelpCircle,
  ChevronRight,
  Mail,
  Star,
  Share2,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const { darkMode, setDarkMode } = useTheme();
  const [notifications, setNotifications] = useState(true);

  const settingsGroups = [
    {
      title: t("preferences"),
      items: [
        {
          icon: Globe,
          label: t("language"),
          type: "select" as const,
          value: language,
          options: [
            { value: "english", label: "English" },
            { value: "hindi", label: "हिंदी (Hindi)" },
          ],
          onChange: setLanguage as (v: string) => void,
        },
        {
          icon: darkMode ? Moon : Sun,
          label: t("darkMode"),
          type: "toggle" as const,
          value: darkMode,
          onChange: (val: boolean) => setDarkMode(val),
        },
        {
          icon: Bell,
          label: t("notifications"),
          type: "toggle" as const,
          value: notifications,
          onChange: (val: boolean) => setNotifications(val),
        },
      ],
    },
    {
      title: t("support"),
      items: [
        { icon: HelpCircle, label: "Help & FAQ", type: "link" as const },
        { icon: Mail, label: "Contact Us", type: "link" as const },
        { icon: Star, label: "Rate App", type: "link" as const },
        { icon: Share2, label: "Share App", type: "link" as const },
      ],
    },
    {
      title: t("about"),
      items: [
        { icon: Info, label: "About FactRakshak", type: "link" as const },
        { icon: Shield, label: "Privacy Policy", type: "link" as const },
      ],
    },
  ];

  return (
    <div className="min-h-screen px-5 pb-28 pt-6 bg-cream">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-[var(--font-serif)] text-charcoal mb-1">
            {t("profile")}
          </h1>
          <p className="text-sm text-charcoal/40">{t("settings")}</p>
        </div>
        <button 
          onClick={logout}
          className="p-2 text-charcoal/40 hover:text-fake transition-colors"
          title={t("logout")}
        >
          <LogOut className="w-5 h-5" />
        </button>
      </motion.div>

      {/* User Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-charcoal rounded-2xl p-6 mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-teal/15 rounded-xl flex items-center justify-center">
            <User className="w-7 h-7 text-teal" />
          </div>
          <div className="flex-1 text-off-white">
            <h2 className="text-lg font-semibold font-[var(--font-serif)] mb-0.5">
              {user ? user.name : "Guest User"}
            </h2>
            <p className="text-xs text-off-white/40">
              {user ? user.email : "Sign in to sync history"}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-off-white/8">
          <div className="text-center">
            <div className="text-xl font-semibold text-off-white font-[var(--font-serif)]">
              47
            </div>
            <div className="text-[10px] text-off-white/30 mt-0.5 uppercase tracking-wider">
              Checks
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl font-semibold text-teal font-[var(--font-serif)]">
              92%
            </div>
            <div className="text-[10px] text-off-white/30 mt-0.5 uppercase tracking-wider">
              Accuracy
            </div>
          </div>
          <div className="text-center">
            <div className="text-xl font-semibold text-off-white font-[var(--font-serif)]">
              15
            </div>
            <div className="text-[10px] text-off-white/30 mt-0.5 uppercase tracking-wider">
              This Week
            </div>
          </div>
        </div>
      </motion.div>

      {/* Settings Groups */}
      {settingsGroups.map((group, groupIndex) => (
        <motion.div
          key={groupIndex}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + groupIndex * 0.08 }}
          className="mb-5"
        >
          <h3 className="text-[11px] font-medium text-charcoal/30 uppercase tracking-widest mb-2.5 px-1">
            {group.title}
          </h3>

          <div className="bg-white rounded-xl overflow-hidden border border-charcoal/5">
            {group.items.map((item, itemIndex) => {
              const ItemIcon = item.icon;

              return (
                <div key={itemIndex}>
                  <div className="p-4 flex items-center justify-between hover:bg-cream/50 transition-colors duration-150 cursor-pointer">
                    <div className="flex items-center gap-3 flex-1">
                      <div className="w-9 h-9 bg-charcoal/[0.04] rounded-lg flex items-center justify-center">
                        <ItemIcon className="w-4 h-4 text-charcoal/50" />
                      </div>
                      <span className="text-sm text-charcoal/75">
                        {item.label}
                      </span>
                    </div>

                    {item.type === "toggle" && (
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          (
                            item as {
                              onChange: (v: boolean) => void;
                              value: boolean;
                            }
                          ).onChange(
                            !(
                              item as {
                                onChange: (v: boolean) => void;
                                value: boolean;
                              }
                            ).value
                          )
                        }
                        className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer ${(item as { value: boolean }).value
                          ? "bg-teal"
                          : "bg-charcoal/15"
                          }`}
                      >
                        <motion.div
                          className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                          animate={{
                            left: (item as { value: boolean }).value
                              ? "22px"
                              : "2px",
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                        />
                      </motion.button>
                    )}

                    {item.type === "select" && (
                      <select
                        value={
                          (item as { value: string }).value
                        }
                        onChange={(e) =>
                          (
                            item as { onChange: (v: string) => void }
                          ).onChange(e.target.value)
                        }
                        className="px-3 py-1.5 bg-charcoal/[0.04] border border-charcoal/8 rounded-lg text-xs font-medium text-charcoal/60 focus:outline-none focus:border-teal/40 cursor-pointer"
                      >
                        {(
                          item as {
                            options: { value: string; label: string }[];
                          }
                        ).options?.map(
                          (option: { value: string; label: string }) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          )
                        )}
                      </select>
                    )}

                    {item.type === "link" && (
                      <ChevronRight className="w-4 h-4 text-charcoal/15" />
                    )}
                  </div>

                  {itemIndex < group.items.length - 1 && (
                    <div className="h-px bg-charcoal/5 mx-4" />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      ))}

      {/* Version */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-[11px] text-charcoal/20 mb-4 tracking-wide"
      >
        FactRakshak v1.0.0
      </motion.div>

      {/* Privacy Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="bg-charcoal/[0.03] rounded-xl p-5 border border-charcoal/5"
      >
        <div className="flex items-start gap-3">
          <Shield className="w-4 h-4 text-bronze mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-charcoal/60 mb-1">
              Your Privacy Matters
            </h3>
            <p className="text-[12px] text-charcoal/35 leading-relaxed">
              We don't store or share your personal data. All fact-checking is
              done securely. Your search history is stored locally on your device
              only.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
