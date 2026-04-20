import { Outlet, useLocation, Navigate } from "react-router";
import { BottomNav } from "./BottomNav";
import { AnimatePresence, motion } from "motion/react";
import { useAuth } from "../context/AuthContext";

export function Root() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const hideNav = location.pathname === "/" || location.pathname === "/analysis" || location.pathname === "/auth";

  // Protected route logic
  if (location.pathname === "/dashboard" && !isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  // Redirect from home to auth if not logged in (optional, but requested "Dashboard only accessible after login", let's assume home is public)

  return (
    <div className="min-h-screen bg-cream font-[var(--font-sans)]">
      <div className="mx-auto max-w-md relative min-h-screen pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
