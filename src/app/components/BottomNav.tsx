import { Home, LayoutDashboard, User } from "lucide-react";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export function BottomNav() {
  const location = useLocation();
  const { t } = useLanguage();

  const navItems = [
    { path: "/home", icon: Home, label: t("home") },
    { path: "/dashboard", icon: LayoutDashboard, label: t("dashboard") },
    { path: "/profile", icon: User, label: t("profile") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-charcoal/5 max-w-md mx-auto z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className="flex flex-col items-center justify-center flex-1 h-full relative"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center"
              >
                <item.icon
                  className={`w-5 h-5 transition-colors duration-200 ${
                    isActive ? "text-charcoal" : "text-charcoal/25"
                  }`}
                  strokeWidth={isActive ? 2 : 1.5}
                />
                <span
                  className={`text-[10px] mt-1 tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-charcoal font-medium"
                      : "text-charcoal/25"
                  }`}
                >
                  {item.label}
                </span>
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-charcoal rounded-b-full"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
