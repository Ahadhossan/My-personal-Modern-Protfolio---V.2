import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Briefcase, UserRound, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

interface FloatingHireMeButtonProps {
  onHireMe: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Animation Variants ---------- */

// Dropdown menu animation
const menuVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 320,
      damping: 24,
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.96,
    transition: {
      duration: 0.15,
      ease: "easeIn",
    },
  },
};

// Individual menu row animation
const rowVariants: Variants = {
  hidden: { opacity: 0, x: 14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
      ease: EASE,
    },
  },
};

const FloatingHireMeButton = ({ onHireMe }: FloatingHireMeButtonProps) => {
  const reduceMotion = Boolean(useReducedMotion());

  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);

  const { pathname } = useLocation();

  // Hide the floating button on Work With Me page
  const isOnWorkWithMe = pathname.startsWith("/workwithme");

  // Close dropdown when clicking outside or pressing Escape.
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close dropdown whenever the route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Hide the entire component on Work With Me page.
  if (isOnWorkWithMe) return null;

  // Handle Hire Me click.
  const handleHireMe = () => {
    setIsOpen(false);
    onHireMe();
  };

  return (
    <motion.div
      ref={menuRef}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: 0.8,
      }}
      className="fixed bottom-6 right-5 z-[9999] sm:bottom-8 sm:right-8"
    >
      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={reduceMotion ? undefined : menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ originX: 1, originY: 1 }}
            role="menu"
            aria-label="Contact options"
            className="absolute bottom-[calc(100%+16px)] right-0 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
          >
            {/* Hire Me */}
            <motion.div variants={reduceMotion ? undefined : rowVariants}>
              <button
                type="button"
                role="menuitem"
                onClick={handleHireMe}
                className="group/item flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-blue-500/10 cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6 dark:bg-blue-500/15 dark:text-blue-400">
                  <UserRound size={19} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                    Hire Me
                  </span>

                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                    Discuss a project or role
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-transform duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-blue-500"
                />
              </button>
            </motion.div>

            {/* Work With Me */}
            <motion.div variants={reduceMotion ? undefined : rowVariants}>
              <Link
                to="/workwithme"
                role="menuitem"
                onClick={() => setIsOpen(false)}
                className="group/item flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:bg-violet-500/10 cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6 dark:bg-violet-500/15 dark:text-violet-400">
                  <Briefcase size={19} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                    Work With Me
                  </span>

                  <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                    Explore work preferences
                  </span>
                </span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-transform duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-violet-500"
                />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Hire Me Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={isOpen ? "Close contact options" : "Open contact options"}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
        whileTap={reduceMotion ? undefined : { scale: 0.92 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 18,
        }}
        className="group relative flex h-[68px] w-[68px] items-center justify-center rounded-full border border-[#2a7fa3]/30 bg-[#2a7fa3] text-white shadow-[0_8px_30px_rgba(42,127,163,0.4)] outline-none transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(42,127,163,0.6)] focus-visible:ring-2 focus-visible:ring-[#5bb8e0] focus-visible:ring-offset-4 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950 sm:h-[76px] sm:w-[76px]"
      >
        {/* Attention Ripple */}
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#2a7fa3]/40 motion-safe:animate-ping [animation-duration:3s]"
          />
        )}

        {/* Dashed Rotating Ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#5bb8e0]/70 motion-safe:animate-spin [animation-duration:18s]"
        />

        {/* Glow Effect */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-white/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Main Icon */}
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-inner transition-transform duration-300 group-hover:-rotate-6 sm:h-14 sm:w-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "open"}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      rotate: -90,
                      scale: 0.5,
                    }
              }
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              exit={
                reduceMotion
                  ? undefined
                  : {
                      opacity: 0,
                      rotate: 90,
                      scale: 0.5,
                    }
              }
              transition={{ duration: 0.18 }}
              className="flex"
            >
              {isOpen ? (
                <X size={24} strokeWidth={2} />
              ) : (
                <Briefcase size={24} strokeWidth={1.8} />
              )}
            </motion.span>
          </AnimatePresence>
        </span>

        {/* Availability Indicator */}
        <AnimatePresence>
          {!isOpen && (
            <motion.span
              key="availability"
              aria-hidden="true"
              initial={reduceMotion ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              exit={reduceMotion ? undefined : { scale: 0 }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 18,
              }}
              className="absolute right-1 top-1 flex h-3.5 w-3.5 sm:right-1.5 sm:top-1.5"
            >
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />

              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-[2.5px] border-[#2a7fa3] bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.65)]" />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Hover Tooltip */}
        <span className="pointer-events-none absolute right-[calc(100%+14px)] translate-x-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
          {isOpen ? "Close menu" : "Let's Connect"}
        </span>
      </motion.button>
    </motion.div>
  );
};

export default FloatingHireMeButton;
