// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { motion, useInView, animate, useReducedMotion } from "framer-motion";
// import { FolderKanban, Building2, BadgeCheck } from "lucide-react";

// interface StatItem {
//   title: string;
//   hint: string;
//   value: number;
//   suffix: string;
//   icon: React.ElementType;
// }

// const stats: StatItem[] = [
//   {
//     title: "Projects Completed",
//     hint: "Web, mobile and dashboards",
//     value: 90,
//     suffix: "+",
//     icon: FolderKanban,
//   },
//   {
//     title: "Company Projects",
//     hint: "Shipped with real teams",
//     value: 3,
//     suffix: "+",
//     icon: Building2,
//   },
//   {
//     title: "Years of Experience",
//     hint: "Building for the web",
//     value: 2,
//     suffix: "+",
//     icon: BadgeCheck,
//   },
// ];

// const Counter: React.FC<{ value: number; suffix: string }> = ({
//   value,
//   suffix,
// }) => {
//   const ref = useRef<HTMLDivElement>(null);
//   const isInView = useInView(ref, { once: true, margin: "-50px" });
//   const reduce = useReducedMotion();
//   const [display, setDisplay] = useState(0);

//   useEffect(() => {
//     if (!isInView) return;

//     if (reduce) {
//       setDisplay(value);
//       return;
//     }

//     const controls = animate(0, value, {
//       duration: 1.6,
//       ease: "easeOut",
//       onUpdate: (v) => setDisplay(Math.floor(v)),
//     });

//     return () => controls.stop();
//   }, [isInView, value, reduce]);

//   return (
//     <div
//       ref={ref}
//       className="flex items-baseline gap-1 text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl"
//     >
//       <span
//         className="
//           bg-gradient-to-b from-slate-900 to-slate-600
//           bg-clip-text text-transparent
//           transition-all duration-300
//           hover:-translate-y-1
//           dark:from-white dark:to-slate-400
//         "
//       >
//         {display}
//       </span>

//       <span
//         className="
//           text-3xl text-[#15919B] sm:text-4xl
//           transition-colors duration-500 ease-in-out
//         "
//       >
//         {suffix}
//       </span>
//     </div>
//   );
// };

// const StatCard: React.FC<{ item: StatItem; index: number }> = ({
//   item,
//   index,
// }) => {
//   const Icon = item.icon;

//   // Cursor spotlight effect
//   const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     const rect = e.currentTarget.getBoundingClientRect();

//     e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
//     e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-50px" }}
//       transition={{
//         duration: 0.5,
//         delay: index * 0.1,
//         ease: "easeOut",
//       }}
//       onMouseMove={onMove}
//       className="
//         group relative isolate cursor-pointer overflow-hidden rounded-2xl
//         border border-[#0E1525]/15 bg-white p-6
//         shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-20px_rgba(15,23,42,0.15)]

//         transition-all duration-300
//           hover:-translate-y-1 hover:border-[#15919B]
//         hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(21,145,155,0.3)]

//         dark:border-white/10 dark:bg-slate-900
//         dark:shadow-[0_12px_35px_-20px_rgba(0,0,0,0.6)]
//         dark:hover:border-[#15919B]
//         dark:hover:shadow-[0_24px_48px_-20px_rgba(21,145,155,0.2)]
//         sm:p-8
//       "
//     >
//       {/* Icon */}
//       <div className="flex items-start justify-between">
//         <div
//           className="
//             flex h-11 w-11 items-center justify-center rounded-xl
//             bg-[#15919B]/10 text-[#15919B]

//             transition-[background-color,color,transform]
//             duration-500 ease-in-out

//             group-hover:bg-[#15919B] group-hover:text-white

//             dark:bg-[#15919B]/15 dark:text-[#42c5ce]
//             dark:group-hover:bg-[#15919B]
//             dark:group-hover:text-white
//           "
//         >
//           <Icon size={22} strokeWidth={2} />
//         </div>
//       </div>

//       {/* Animated Counter */}
//       <div className="mt-8">
//         <Counter value={item.value} suffix={item.suffix} />
//       </div>
//       {/* Text */}
//       <h3
//         className="mt-4 text-base font-semibold
//             text-[#584e4e] transition-colors duration-300
//             dark:text-slate-100
//             sm:text-lg
//           "
//       >
//         {item.title}
//       </h3>

//       <p className="mt-2 text-[16px] leading-relaxed= text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
//         {item.hint}
//       </p>
//       {/* Bottom hover accent */}
//       <span
//         className="
//             absolute bottom-0 left-0 h-[2px] w-0
//             bg-[#15919B] transition-all duration-300
//             group-hover:w-full
//           "
//       />
//     </motion.div>
//   );
// };

// const StatsSection: React.FC = () => {
//   return (
//     <section
//       className="
//         border-t border-black/10 dark:border-slate-800 relative bg-white transition-colors duration-300 dark:bg-[#050505]
//       "
//     >
//       <div
//         className="grid grid-cols-1 gap-6 sm:grid-cols-3 mx-auto max-w-7xl
//         px-5 py-14 sm:px-6 sm:py-24 md:px-10 md:py-30

//         transition-[background-color,border-color,color]
//         duration-500 ease-in-out "
//       >
//         {stats.map((item, index) => (
//           <StatCard key={item.title} item={item} index={index} />
//         ))}
//       </div>
//     </section>
//   );
// };

// export default StatsSection;

"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "framer-motion";
import { FolderKanban, Building2, BadgeCheck } from "lucide-react";

interface StatItem {
  title: string;
  hint: string;
  value: number;
  suffix: string;
  icon: React.ElementType;
}

const stats: StatItem[] = [
  {
    title: "Projects Completed",
    hint: "Web, mobile and dashboards",
    value: 90,
    suffix: "+",
    icon: FolderKanban,
  },
  {
    title: "Company Projects",
    hint: "Shipped with real teams",
    value: 3,
    suffix: "+",
    icon: Building2,
  },
  {
    title: "Years of Experience",
    hint: "Building for the web",
    value: 2,
    suffix: "+",
    icon: BadgeCheck,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants (opacity + transform only, no blur: cheap to run) ---------- */

// Reduced-motion fallback: everything is simply visible
const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 140,
      damping: 20,
      // children (icon, text) follow right after the card lands
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
};

const iconVariants: Variants = {
  hidden: { scale: 0, rotate: -45 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 300, damping: 14 },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/* ---------- Animated top border (replaces the static border-t) ---------- */

const AnimatedBorder: React.FC<{ reduceMotion: boolean }> = ({
  reduceMotion,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const on = reduceMotion || inView;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
    >
      {/* Faint static track */}
      <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-slate-800" />

      {/* Glowing line that draws left to right and fades toward the end */}
      <motion.span
        initial={{ scaleX: reduceMotion ? 1 : 0 }}
        animate={{ scaleX: on ? 1 : 0 }}
        transition={{ duration: 1.4, ease: EASE }}
        style={{ originX: 0 }}
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#15919B] via-[#2a7fa3]/70 to-transparent shadow-[0_0_12px_rgba(21,145,155,0.6)]"
      />

      {!reduceMotion && (
        // Glowing head that leads the line, once (no endless loop)
        <motion.span
          initial={{ left: "0%", opacity: 0 }}
          animate={
            on
              ? { left: "100%", opacity: [0, 1, 1, 0] }
              : { left: "0%", opacity: 0 }
          }
          transition={{
            duration: 1.4,
            ease: EASE,
            opacity: { duration: 1.4, times: [0, 0.1, 0.85, 1] },
          }}
          style={{ y: "-50%" }}
          className="absolute top-0 -ml-[3px] h-1.5 w-1.5 rounded-full bg-[#15919B] shadow-[0_0_10px_3px_rgba(21,145,155,0.7)]"
        />
      )}
    </div>
  );
};

/* ---------- Counter ----------
   The number lives in a motion value, so counting does NOT re-render React
   on every frame (the old version called setState ~100 times per counter). */

const Counter: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = Boolean(useReducedMotion());

  const count = useMotionValue(reduce ? value : 0);
  const rounded = useTransform(count, (v) => Math.round(v));

  // Flips to true once, when the count reaches its target
  const [done, setDone] = useState(reduce);

  useEffect(() => {
    if (!isInView || reduce) return;

    const controls = animate(count, value, {
      duration: 1.8,
      ease: EASE,
      onComplete: () => setDone(true),
    });

    return () => controls.stop();
  }, [isInView, value, reduce, count]);

  return (
    <div
      ref={ref}
      role="text"
      aria-label={`${value}${suffix}`}
      className="flex items-baseline gap-1 text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl"
    >
      {/* The invisible copy reserves the final width, so the "+" never shifts */}
      <motion.span
        aria-hidden="true"
        animate={{ scale: done && !reduce ? [1, 1.1, 1] : 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ originX: 0, originY: 1 }}
        className="relative inline-block"
      >
        <span className="invisible">{value}</span>

        <motion.span
          className="
            absolute inset-0
            bg-gradient-to-b from-slate-900 to-slate-600
            bg-clip-text text-transparent
            dark:from-white dark:to-slate-400
          "
        >
          {rounded}
        </motion.span>
      </motion.span>

      {/* The "+" pops in as the count lands */}
      <motion.span
        aria-hidden="true"
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={done ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 12 }}
        className="text-3xl text-[#15919B] sm:text-4xl"
      >
        {suffix}
      </motion.span>
    </div>
  );
};

/* ---------- Card ---------- */

const StatCard: React.FC<{ item: StatItem; reduceMotion: boolean }> = ({
  item,
  reduceMotion,
}) => {
  const Icon = item.icon;

  // Cursor spotlight: a small pre-drawn glow that is MOVED with a transform,
  // so nothing has to be repainted while the mouse moves.
  const sx = useMotionValue(0);
  const sy = useMotionValue(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();

    sx.set(e.clientX - rect.left - 160);
    sy.set(e.clientY - rect.top - 160);
  };

  return (
    <motion.div
      variants={reduceMotion ? still : cardVariants}
      onPointerMove={onMove}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -6,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
      }
      className="
        group relative isolate cursor-pointer overflow-hidden rounded-2xl
        border border-[#0E1525]/15 bg-white p-6
        shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-20px_rgba(15,23,42,0.15)]

        transition-[border-color,box-shadow] duration-300
        hover:border-[#15919B]
        hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(21,145,155,0.3)]

        dark:border-white/10 dark:bg-slate-900
        dark:shadow-[0_12px_35px_-20px_rgba(0,0,0,0.6)]
        dark:hover:border-[#15919B]
        dark:hover:shadow-[0_24px_48px_-20px_rgba(21,145,155,0.2)]
        sm:p-8
      "
    >
      {/* Cursor spotlight (mouse only) */}
      {!reduceMotion && (
        <motion.span
          aria-hidden="true"
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 -z-10 h-80 w-80 rounded-full opacity-0 transition-opacity duration-300 will-change-transform group-hover:opacity-100 [background:radial-gradient(closest-side,rgba(21,145,155,0.16),transparent)]"
        />
      )}

      {/* Icon: pops in with a small spin */}
      <div className="flex items-start justify-between">
        <motion.div variants={reduceMotion ? still : iconVariants}>
          <div
            className="
              flex h-11 w-11 items-center justify-center rounded-xl
              bg-[#15919B]/10 text-[#15919B]

              transition-[background-color,color,transform]
              duration-500 ease-in-out

              group-hover:-rotate-6 group-hover:scale-110
              group-hover:bg-[#15919B] group-hover:text-white

              dark:bg-[#15919B]/15 dark:text-[#42c5ce]
              dark:group-hover:bg-[#15919B]
              dark:group-hover:text-white
            "
          >
            <Icon size={22} strokeWidth={2} />
          </div>
        </motion.div>
      </div>

      {/* Animated Counter */}
      <div className="mt-8">
        <Counter value={item.value} suffix={item.suffix} />
      </div>

      {/* Text */}
      <motion.h3
        variants={reduceMotion ? still : textVariants}
        className="mt-4 text-base font-semibold text-[#584e4e] transition-colors duration-300 dark:text-slate-100 sm:text-lg"
      >
        {item.title}
      </motion.h3>

      <motion.p
        variants={reduceMotion ? still : textVariants}
        className="mt-2 text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]"
      >
        {item.hint}
      </motion.p>

      {/* Bottom hover accent */}
      <span
        aria-hidden="true"
        className="
          absolute bottom-0 left-0 h-[2px] w-0
          bg-[#15919B] transition-all duration-500 ease-out
          group-hover:w-full
        "
      />
    </motion.div>
  );
};

/* ---------- Section ---------- */

const StatsSection: React.FC = () => {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative bg-white transition-colors duration-300 dark:bg-[#050505]">
      {/* Top border: draws itself once when the section scrolls into view */}
      <AnimatedBorder reduceMotion={reduceMotion} />

      <motion.div
        variants={reduceMotion ? still : gridVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-14 sm:grid-cols-3 sm:px-6 sm:py-24 md:px-10 md:py-30"
      >
        {stats.map((item) => (
          <StatCard key={item.title} item={item} reduceMotion={reduceMotion} />
        ))}
      </motion.div>
    </section>
  );
};

export default StatsSection;
