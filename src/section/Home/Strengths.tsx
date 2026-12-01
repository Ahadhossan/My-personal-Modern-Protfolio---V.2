// import React, { useState } from "react";
// import {
//   Lightbulb,
//   MessageCircle,
//   UserCheck,
//   Users,
//   Clock,
//   RefreshCw,
//   Compass,
//   Target,
//   Eye,
//   GraduationCap,
//   ChevronDown,
//   type LucideIcon,
// } from "lucide-react";

// interface Strength {
//   title: string;
//   description: string;
//   icon: LucideIcon;
// }

// const strengths: Strength[] = [
//   {
//     title: "Problem Solving",
//     description:
//       "Breaking down complex challenges into clear, workable solutions.",
//     icon: Lightbulb,
//   },
//   {
//     title: "Technical Communication",
//     description:
//       "Translating technical concepts into clear, actionable language.",
//     icon: MessageCircle,
//   },
//   {
//     title: "Client Support",
//     description: "Building trust through responsive, dependable collaboration.",
//     icon: UserCheck,
//   },
//   {
//     title: "Team Collaboration",
//     description: "Working closely across roles to move shared goals forward.",
//     icon: Users,
//   },
//   {
//     title: "Time Management",
//     description:
//       "Prioritizing tasks effectively to consistently meet deadlines.",
//     icon: Clock,
//   },
//   {
//     title: "Adaptability",
//     description:
//       "Adjusting quickly to new tools, teams, and shifting priorities.",
//     icon: RefreshCw,
//   },
//   {
//     title: "Leadership & Mentoring",
//     description: "Guiding teammates and sharing knowledge to help others grow.",
//     icon: Compass,
//   },
//   {
//     title: "Attention to Detail",
//     description:
//       "Catching the small things that make the difference in quality.",
//     icon: Target,
//   },
//   {
//     title: "User-Centric Thinking",
//     description: "Designing around real needs, not assumptions about them.",
//     icon: Eye,
//   },
//   {
//     title: "Continuous Learning",
//     description:
//       "Staying curious and keeping pace with evolving tools and practices.",
//     icon: GraduationCap,
//   },
// ];

// const INITIAL_COUNT = 6;

// const GRID_CLASSES =
//   "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3";

// interface CardProps {
//   item: Strength;
//   number: number;
//   forceVisible?: boolean;
//   staggerDelay?: number;
// }

// const StrengthCard: React.FC<CardProps> = ({
//   item,
//   number,
//   forceVisible,
//   staggerDelay = 0,
// }) => {
//   const Icon = item.icon;
//   const animated = forceVisible !== undefined;
//   const visible = animated ? forceVisible : true;

//   return (
//     // Outer wrapper: reveal animation + number tab er jonno (card er overflow-hidden e clip hoy na)
//     <div
//       style={
//         animated
//           ? {
//               transitionDelay: visible ? `${staggerDelay}ms` : "0ms",
//             }
//           : undefined
//       }
//       className={`group/card relative h-full ${
//         animated
//           ? `transition-all duration-700 ease-out motion-reduce:transition-none ${
//               visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
//             }`
//           : ""
//       }`}
//     >
//       {/* Number tab: card er baire, hover e slide kore ber hobe */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute top-6 -right-4 z-10 flex h-11 min-w-11 items-center justify-center
//           rounded-xl bg-[#15919B] px-3 font-space text-sm font-bold text-white
//           shadow-lg shadow-teal-900/20
//           translate-x-[-12px] opacity-0
//           transition-all duration-300 ease-out
//           group-hover/card:translate-x-0 group-hover/card:opacity-100
//           sm:h-12 sm:min-w-12 sm:text-base"
//       >
//         {String(number).padStart(2, "0")}
//       </span>

//       <div
//         className="
//           group relative h-full overflow-hidden rounded-2xl
//           border border-[#0E1525]/15 bg-white p-5
//           transition-all duration-300
//           hover:-translate-y-1 hover:border-[#15919B]
//           hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]
//           dark:border-white/10 dark:bg-slate-900
//           dark:hover:border-[#15919B]
//           dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.3)]
//           sm:p-6 cursor-pointer
//         "
//       >
//         {/* Icon */}
//         <div
//           className="
//             flex h-10 w-10 items-center justify-center rounded-lg
//             bg-[#15919B]/10 text-[#15919B]
//             transition-colors duration-300
//             group-hover:bg-[#15919B] group-hover:text-white
//             dark:bg-[#15919B]/15 dark:text-[#45c4ce]
//             dark:group-hover:bg-[#15919B]
//             dark:group-hover:text-white
//           "
//         >
//           <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
//         </div>

//         {/* Title */}
//         <h3 className="relative mt-4 text-base font-semibold text-[#584e4e] transition-colors duration-300 dark:text-slate-100 sm:text-lg">
//           {item.title}
//         </h3>

//         {/* Description */}
//         <p className="relative mt-2 text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
//           {item.description}
//         </p>

//         {/* Bottom hover accent */}
//         <span
//           className="
//             absolute bottom-0 left-0 h-[2px] w-0
//             bg-[#15919B] transition-all duration-300
//             group-hover:w-full
//           "
//         />
//       </div>
//     </div>
//   );
// };

// const Strengths: React.FC = () => {
//   const [showAll, setShowAll] = useState(false);

//   const hasMore = strengths.length > INITIAL_COUNT;
//   const initialItems = strengths.slice(0, INITIAL_COUNT);
//   const extraItems = strengths.slice(INITIAL_COUNT);

//   return (
//     <section
//       id="strengths"
//       className="relative bg-white transition-colors duration-300 dark:bg-[#050505] "
//     >
//       <div
//         className="mx-auto max-w-7xl  px-5 py-14 sm:px-6 sm:py-24 md:px-10 md:py-30 dark:border-slate-800 border-black/10 border-t
//       "
//       >
//         {/* Eyebrow */}
//         <div className="mb-5 flex items-center gap-3 sm:mb-6 md:mb-8">
//           <div className="flex items-center justify-center gap-1.5">
//             <i
//               className="
//               block h-[3px] w-[70px] rounded-sm
//               bg-gradient-to-r from-[#8fc4dc] to-[#487081]
//             "
//             />
//           </div>

//           <span
//             className="
//             font-space text-[10px] uppercase tracking-[0.2em]
//             text-black transition-colors duration-300
//             dark:text-slate-400
//             sm:text-xs sm:tracking-[0.25em]
//           "
//           >
//             What I Bring
//           </span>
//         </div>

//         {/* Section heading */}
//         <h2
//           className="text-[28px] font-semibold leading-tight
//           text-[#0F2E33] transition-colors duration-300
//           dark:text-white
//           sm:text-[34px] lg:text-[40px]
//         "
//         >
//           Professional Strengths
//         </h2>

//         <div id="strengths-list" className="mt-8 sm:mt-10">
//           {/* Initial cards */}
//           <div className={GRID_CLASSES}>
//             {initialItems.map((item, index) => (
//               <StrengthCard key={item.title} item={item} number={index + 1} />
//             ))}
//           </div>

//           {/* Expandable cards */}
//           {hasMore && (
//             <div
//               aria-hidden={!showAll}
//               className={`
//               grid transition-[grid-template-rows]
//               duration-700 ease-in-out
//               motion-reduce:transition-none
//               ${showAll ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
//             `}
//             >
//               {/* -mx/px: container er padding er soman, jate number tab ar hover shadow side e clip na hoy */}
//               <div className="-mx-5 min-h-0 overflow-hidden px-5 sm:-mx-6 sm:px-6">
//                 <div className="pb-6 pt-4 sm:pt-5">
//                   <div className={GRID_CLASSES}>
//                     {extraItems.map((item, i) => (
//                       <StrengthCard
//                         key={item.title}
//                         item={item}
//                         number={INITIAL_COUNT + i + 1}
//                         forceVisible={showAll}
//                         staggerDelay={200 + i * 90}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Show More / Show Less */}
//         {hasMore && (
//           <div
//             className={`
//             flex justify-center
//             transition-[margin] duration-700 ease-in-out
//             ${showAll ? "mt-2" : "mt-8 sm:mt-10"}
//           `}
//           >
//             <button
//               type="button"
//               onClick={() => setShowAll((prev) => !prev)}
//               aria-expanded={showAll}
//               aria-controls="strengths-list"
//               className="
//               group inline-flex items-center gap-2 rounded-full
//               border-2 border-[#15919B] px-6 py-2.5
//               text-sm font-medium text-[#0F2E33]
//               transition-all duration-300
//               hover:bg-[#15919B] hover:text-white
//               active:scale-[0.97]
//               dark:border-[#15919B]/70
//               dark:text-slate-200
//               dark:hover:bg-[#15919B]
//               dark:hover:text-white
//             "
//             >
//               {showAll
//                 ? "Show Less"
//                 : `Show ${strengths.length - INITIAL_COUNT} More`}

//               <ChevronDown
//                 className={`
//                 h-3.5 w-3.5 transition-transform duration-300
//                 ${showAll ? "rotate-180" : ""}
//               `}
//                 strokeWidth={2}
//               />
//             </button>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// };

// export default Strengths;

import React, { useRef, useState } from "react";
import type { PointerEvent } from "react";
import {
  Lightbulb,
  MessageCircle,
  UserCheck,
  Users,
  Clock,
  RefreshCw,
  Compass,
  Target,
  Eye,
  GraduationCap,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

interface Strength {
  title: string;
  description: string;
  icon: LucideIcon;
}

const strengths: Strength[] = [
  {
    title: "Problem Solving",
    description:
      "Breaking down complex challenges into clear, workable solutions.",
    icon: Lightbulb,
  },
  {
    title: "Technical Communication",
    description:
      "Translating technical concepts into clear, actionable language.",
    icon: MessageCircle,
  },
  {
    title: "Client Support",
    description: "Building trust through responsive, dependable collaboration.",
    icon: UserCheck,
  },
  {
    title: "Team Collaboration",
    description: "Working closely across roles to move shared goals forward.",
    icon: Users,
  },
  {
    title: "Time Management",
    description:
      "Prioritizing tasks effectively to consistently meet deadlines.",
    icon: Clock,
  },
  {
    title: "Adaptability",
    description:
      "Adjusting quickly to new tools, teams, and shifting priorities.",
    icon: RefreshCw,
  },
  {
    title: "Leadership & Mentoring",
    description: "Guiding teammates and sharing knowledge to help others grow.",
    icon: Compass,
  },
  {
    title: "Attention to Detail",
    description:
      "Catching the small things that make the difference in quality.",
    icon: Target,
  },
  {
    title: "User-Centric Thinking",
    description: "Designing around real needs, not assumptions about them.",
    icon: Eye,
  },
  {
    title: "Continuous Learning",
    description:
      "Staying curious and keeping pace with evolving tools and practices.",
    icon: GraduationCap,
  },
];

const INITIAL_COUNT = 6;

const GRID_CLASSES =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants (opacity + transform only: cheap to run) ---------- */

// Reduced-motion fallback: everything is simply visible
const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const headerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const eyebrowBarVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.75, ease: EASE } },
};

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 44, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: EASE },
  },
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
        // Glowing head that leads the line (plays once, no endless loop)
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

/* ---------- Card ---------- */

interface CardProps {
  item: Strength;
  number: number;
  reduceMotion: boolean;
}

const StrengthCard: React.FC<CardProps> = ({ item, number, reduceMotion }) => {
  const Icon = item.icon;

  // Pointer position inside the card (0 → 1) drives a gentle 3D tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  // Spotlight: a small pre-drawn glow that is MOVED with a transform,
  // so nothing is repainted while the mouse moves.
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);

  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), spring);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    gx.set(x - 140);
    gy.set(y - 140);
    px.set(x / rect.width);
    py.set(y / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    // Outer wrapper: entrance + tilt, and the number tab sits outside the
    // card's overflow-hidden so it is not clipped
    <motion.div
      variants={reduceMotion ? still : cardVariants}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      className="group/card relative h-full"
    >
      {/* Number tab: outside the card, slides out on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-6 -right-4 z-10 flex h-11 min-w-11 items-center justify-center
          rounded-xl bg-[#15919B] px-3 font-space text-sm font-bold text-white
          shadow-lg shadow-teal-900/20
          translate-x-[-12px] opacity-0
          transition-all duration-300 ease-out
          group-hover/card:translate-x-0 group-hover/card:opacity-100
          sm:h-12 sm:min-w-12 sm:text-base"
      >
        {String(number).padStart(2, "0")}
      </span>

      <div
        className="
          group relative h-full cursor-pointer overflow-hidden rounded-2xl
          border border-[#0E1525]/15 bg-white p-5
          transition-[transform,border-color,box-shadow] duration-300
          hover:-translate-y-1 hover:border-[#15919B]
          hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]
          dark:border-white/10 dark:bg-slate-900
          dark:hover:border-[#15919B]
          dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.3)]
          sm:p-6
        "
      >
        {/* Cursor spotlight (mouse only) */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            style={{ x: gx, y: gy }}
            className="pointer-events-none absolute left-0 top-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform group-hover:opacity-100 [background:radial-gradient(closest-side,rgba(21,145,155,0.14),transparent)]"
          />
        )}

        {/* Icon */}
        <div
          className="
            relative flex h-10 w-10 items-center justify-center rounded-lg
            bg-[#15919B]/10 text-[#15919B]
            transition-[background-color,color,transform] duration-300
            group-hover:-rotate-6 group-hover:scale-110
            group-hover:bg-[#15919B] group-hover:text-white
            dark:bg-[#15919B]/15 dark:text-[#45c4ce]
            dark:group-hover:bg-[#15919B]
            dark:group-hover:text-white
          "
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
        </div>

        {/* Title */}
        <h3 className="relative mt-4 text-base font-semibold text-[#584e4e] transition-colors duration-300 dark:text-slate-100 sm:text-lg">
          {item.title}
        </h3>

        {/* Description */}
        <p className="relative mt-2 text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
          {item.description}
        </p>

        {/* Bottom hover accent */}
        <span
          aria-hidden="true"
          className="
            absolute bottom-0 left-0 h-[2px] w-0
            bg-[#15919B] transition-all duration-500 ease-out
            group-hover:w-full
          "
        />
      </div>
    </motion.div>
  );
};

/* ---------- Section ---------- */

const HEADING_WORDS = "Professional Strengths".split(" ");

const Strengths: React.FC = () => {
  const reduceMotion = Boolean(useReducedMotion());
  const [showAll, setShowAll] = useState(false);

  const total = strengths.length;
  const hasMore = total > INITIAL_COUNT;
  const initialItems = strengths.slice(0, INITIAL_COUNT);
  const extraItems = strengths.slice(INITIAL_COUNT);

  const shown = showAll ? total : Math.min(INITIAL_COUNT, total);

  return (
    <section
      id="strengths"
      className="relative bg-white transition-colors duration-300 dark:bg-[#050505]"
    >
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-24 md:px-10 md:py-30">
        {/* Top border: draws itself once when scrolled into view */}
        <AnimatedBorder reduceMotion={reduceMotion} />

        {/* Header: eyebrow, then heading words */}
        <motion.div
          variants={reduceMotion ? still : headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3 sm:mb-6 md:mb-8">
            <div className="flex items-center justify-center gap-1.5">
              <motion.i
                variants={reduceMotion ? still : eyebrowBarVariants}
                style={{ originX: 0 }}
                className="block h-[3px] w-[70px] rounded-sm bg-gradient-to-r from-[#8fc4dc] to-[#487081]"
              />
            </div>

            <motion.span
              variants={reduceMotion ? still : fadeRight}
              className="font-space text-[10px] uppercase tracking-[0.2em] text-black transition-colors duration-300 dark:text-slate-400 sm:text-xs sm:tracking-[0.25em]"
            >
              What I Bring
            </motion.span>
          </div>

          {/* Section heading */}
          <motion.h2
            aria-label="Professional Strengths"
            variants={reduceMotion ? still : headingVariants}
            className="text-[28px] font-semibold leading-tight text-[#0F2E33] transition-colors duration-300 dark:text-white sm:text-[34px] lg:text-[40px]"
          >
            {HEADING_WORDS.map((word) => (
              <span
                key={word}
                aria-hidden="true"
                className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom"
              >
                <motion.span
                  variants={reduceMotion ? still : wordVariants}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h2>
        </motion.div>

        <div id="strengths-list" className="mt-8 sm:mt-10">
          {/* Initial cards */}
          <motion.div
            variants={reduceMotion ? still : gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className={GRID_CLASSES}
          >
            {initialItems.map((item, index) => (
              <StrengthCard
                key={item.title}
                item={item}
                number={index + 1}
                reduceMotion={reduceMotion}
              />
            ))}
          </motion.div>

          {/* Expandable cards: height opens, cards stagger in */}
          {hasMore && (
            <AnimatePresence initial={false}>
              {showAll && (
                <motion.div
                  key="extra-cards"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                  // -mx/px: same as the container padding, so the number tab and
                  // hover shadow are not clipped at the sides
                  className="-mx-5 overflow-hidden px-5 sm:-mx-6 sm:px-6"
                >
                  <div className="pb-6 pt-4 sm:pt-5">
                    <motion.div
                      variants={
                        reduceMotion
                          ? still
                          : {
                              hidden: {},
                              visible: {
                                transition: {
                                  staggerChildren: 0.09,
                                  delayChildren: 0.2,
                                },
                              },
                            }
                      }
                      initial="hidden"
                      animate="visible"
                      className={GRID_CLASSES}
                    >
                      {extraItems.map((item, i) => (
                        <StrengthCard
                          key={item.title}
                          item={item}
                          number={INITIAL_COUNT + i + 1}
                          reduceMotion={reduceMotion}
                        />
                      ))}
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        {/* Show More / Show Less */}
        {hasMore && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: EASE }}
            className={`flex flex-col items-center gap-3 transition-[margin] duration-700 ease-in-out ${
              showAll ? "mt-2" : "mt-8 sm:mt-10"
            }`}
          >
            {/* Count text: "Showing 6 of 10", the number slides when it changes */}
            <p
              aria-live="polite"
              className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400"
            >
              Showing
              <span className="relative inline-flex min-w-[1.5ch] justify-center overflow-hidden font-semibold tabular-nums text-[#0F2E33] dark:text-white">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={shown}
                    initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={reduceMotion ? undefined : { y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {shown}
                  </motion.span>
                </AnimatePresence>
              </span>
              of {total} strengths
            </p>

            {/* Progress track fills as more cards are shown */}
            <div
              aria-hidden="true"
              className="h-1 w-40 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
            >
              <motion.div
                initial={false}
                animate={{ width: `${(shown / total) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="h-full rounded-full bg-gradient-to-r from-[#15919B] to-[#2a7fa3]"
              />
            </div>

            <motion.button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="strengths-list"
              whileHover={reduceMotion ? undefined : { y: -3, scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
              className="
                group inline-flex cursor-pointer items-center gap-2 rounded-full
                border-2 border-[#15919B] px-6 py-2.5
                text-sm font-medium text-[#0F2E33]
                transition-colors duration-300
                hover:bg-[#15919B] hover:text-white
                dark:border-[#15919B]/70
                dark:text-slate-200
                dark:hover:bg-[#15919B]
                dark:hover:text-white
              "
            >
              {/* Label swaps with a short slide */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={showAll ? "less" : "more"}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                >
                  {showAll ? "Show Less" : `Show ${total - INITIAL_COUNT} More`}
                </motion.span>
              </AnimatePresence>

              <motion.span
                animate={{ rotate: showAll ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="inline-flex"
              >
                <ChevronDown
                  className="h-3.5 w-3.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </motion.span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Strengths;
