// "use client";

// import type { MouseEvent } from "react";
// import {
//   Lightbulb,
//   Code2,
//   Users,
//   Sprout,
//   Handshake,
//   type LucideIcon,
// } from "lucide-react";

// interface PhilosophyItem {
//   title: string;
//   description: string;
//   icon: LucideIcon;
// }

// const philosophyItems: PhilosophyItem[] = [
//   {
//     title: "Keep it simple",
//     description:
//       "Elegant, maintainable solutions are always better than unnecessary complexity.",
//     icon: Code2,
//   },
//   {
//     title: "User-first mindset",
//     description: "Technology should adapt to people, not the other way around.",
//     icon: Users,
//   },
//   {
//     title: "Continuous learning",
//     description:
//       "Growth comes from curiosity and learning something new every day.",
//     icon: Sprout,
//   },
//   {
//     title: "Collaboration over competition",
//     description:
//       "Great products are built through teamwork, trust, and shared knowledge.",
//     icon: Handshake,
//   },
// ];

// // Updates CSS variables so the spotlight follows the cursor.
// const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
//   const rect = e.currentTarget.getBoundingClientRect();

//   e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`);
//   e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`);
// };

// const Philosophy = () => {
//   return (
//     <section className="relative bg-white transition-colors duration-300 dark:bg-[#050505]">
//       <div className="mx-auto max-w-7xl border-t border-[#0E1525]/10 px-5 py-20 transition-colors duration-300 dark:border-white/10 sm:px-6 sm:py-24 md:px-10 md:py-30">
//         <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
//           {/* Left: heading and introduction */}
//           <div className="lg:sticky lg:top-24 lg:self-start">
//             {/* Section Icon */}
//             <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#15919B]/10 text-[#15919B] transition-colors duration-300 dark:bg-teal-400/10 dark:text-teal-300">
//               <Lightbulb className="h-5 w-5" strokeWidth={1.75} />
//             </div>

//             {/* Heading */}
//             <h2 className="mt-4 text-[28px] font-semibold leading-tight text-[#0F2E33] transition-colors duration-300 dark:text-white sm:text-[34px] lg:text-[40px]">
//               My philosophy
//             </h2>

//             {/* Accent Line */}
//             <div className="mt-4 flex items-start justify-start gap-1.5">
//               <i className="block h-[3px] w-[120px] rounded-sm bg-gradient-to-r from-[#8fc4dc] to-[#487081] dark:from-[#5bb8e0] dark:to-[#2a7fa3]" />
//               <b className="h-1.5 w-1.5 rounded-full bg-[#2a7fa3] dark:bg-[#5bb8e0]" />
//             </div>

//             {/* Introduction */}
//             <p className="mt-2 sm:mt-4 sm:text-base max-w-md text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
//               Great code is more than functionality — it reflects clarity,
//               structure, and long-term maintainability. Every project is a
//               chance to solve meaningful problems and build technology that
//               improves people&apos;s lives.
//             </p>

//             <p className="mt-2 sm:mt-4 sm:text-base max-w-md text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
//               My goal is software that&apos;s reliable, intuitive, and impactful
//               — delivered through simplicity, care, and thoughtful design.
//             </p>
//           </div>

//           {/* Right: Philosophy Cards */}
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             {philosophyItems.map(({ title, description, icon: Icon }) => (
//               <div
//                 key={title}
//                 onMouseMove={handleMouseMove}
//                 className="
//                   group relative isolate overflow-hidden rounded-2xl
//                   border border-[#0E1525]/15 bg-white p-6
//                   transition-all duration-300
//           hover:-translate-y-1 hover:border-[#15919B]
//                   dark:border-white/10 dark:bg-slate-900
//                   dark:hover:border-[#15919B] cursor-pointer hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(21,145,155,0.3)] dark:hover:shadow-[0_24px_48px_-20px_rgba(21,145,155,0.2)]
//                 "
//               >
//                 {/* Cursor-following spotlight */}
//                 {/* <div
//                   aria-hidden="true"
//                   className="
//                     pointer-events-none absolute inset-0 -z-10
//                     opacity-0 transition-opacity duration-300
//                     group-hover:opacity-100
//                   "
//                   style={{
//                     background:
//                       "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), rgba(21,145,155,0.14), transparent 70%)",
//                   }}
//                 /> */}

//                 {/* Card Icon */}
//                 <div
//                   className="
//                     flex h-10 w-10 items-center justify-center rounded-lg
//                     bg-[#15919B]/10 text-[#15919B]
//                     transition-colors duration-300
//                     group-hover:bg-[#15919B] group-hover:text-white
//                     dark:bg-teal-400/10 dark:text-teal-300
//                     dark:group-hover:bg-teal-400
//                     dark:group-hover:text-slate-950
//                   "
//                 >
//                   <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
//                 </div>

//                 {/* Card Title */}
//                 <h3 className="relative mt-4 text-base font-semibold text-[#584e4e] transition-colors duration-300 dark:text-slate-100 sm:text-lg">
//                   {title}
//                 </h3>

//                 {/* Card Description */}
//                 <p className="mt-2 text-[16px] leading-relaxed= text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
//                   {description}
//                 </p>
//                 {/* Bottom hover accent */}
//                 <span
//                   className="
//             absolute bottom-0 left-0 h-[2px] w-0
//             bg-[#15919B] transition-all duration-300
//             group-hover:w-full
//           "
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Philosophy;

"use client";

import { useRef } from "react";
import type { FC, PointerEvent } from "react";
import {
  Lightbulb,
  Code2,
  Users,
  Sprout,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

interface PhilosophyItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const philosophyItems: PhilosophyItem[] = [
  {
    title: "Keep it simple",
    description:
      "Elegant, maintainable solutions are always better than unnecessary complexity.",
    icon: Code2,
  },
  {
    title: "User-first mindset",
    description: "Technology should adapt to people, not the other way around.",
    icon: Users,
  },
  {
    title: "Continuous learning",
    description:
      "Growth comes from curiosity and learning something new every day.",
    icon: Sprout,
  },
  {
    title: "Collaboration over competition",
    description:
      "Great products are built through teamwork, trust, and shared knowledge.",
    icon: Handshake,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants (opacity + transform only: cheap to run) ---------- */

// Reduced-motion fallback: everything is simply visible
const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

// Left column: icon, heading, bar and paragraphs arrive one after another
const leftVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const iconPopVariants: Variants = {
  hidden: { scale: 0, rotate: -45, opacity: 0 },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 260, damping: 14 },
  },
};

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const wordVariants: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.75, ease: EASE } },
};

const barVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, ease: EASE } },
};

const dotVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 500, damping: 14, delay: 0.5 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Right column: cards
const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: EASE },
  },
};

/* ---------- Animated top border (replaces the static border-t) ---------- */

const AnimatedBorder: FC<{ reduceMotion: boolean }> = ({ reduceMotion }) => {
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
      <span className="absolute inset-x-0 top-0 h-px bg-[#0E1525]/10 dark:bg-white/10" />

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

const PhilosophyCard: FC<{
  item: PhilosophyItem;
  reduceMotion: boolean;
}> = ({ item, reduceMotion }) => {
  const { title, description, icon: Icon } = item;

  // Pointer position inside the card (0 → 1) drives a gentle 3D tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), spring);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();

    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      variants={reduceMotion ? still : cardVariants}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -4,
              transition: { type: "spring", stiffness: 300, damping: 22 },
            }
      }
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      className="
        group relative isolate cursor-pointer overflow-hidden rounded-2xl
        border border-[#0E1525]/15 bg-white p-6
        transition-[border-color,box-shadow] duration-300
        hover:border-[#15919B]
        hover:shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_48px_-20px_rgba(21,145,155,0.3)]
        dark:border-white/10 dark:bg-slate-900
        dark:hover:border-[#15919B]
        dark:hover:shadow-[0_24px_48px_-20px_rgba(21,145,155,0.2)]
      "
    >
      {/* Card Icon */}
      <div
        className="
          flex h-10 w-10 items-center justify-center rounded-lg
          bg-[#15919B]/10 text-[#15919B]
          transition-[background-color,color,transform] duration-300
          group-hover:-rotate-6 group-hover:scale-110
          group-hover:bg-[#15919B] group-hover:text-white
          dark:bg-teal-400/10 dark:text-teal-300
          dark:group-hover:bg-teal-400
          dark:group-hover:text-slate-950
        "
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
      </div>

      {/* Card Title */}
      <h3 className="relative mt-4 text-base font-semibold text-[#584e4e] transition-colors duration-300 dark:text-slate-100 sm:text-lg">
        {title}
      </h3>

      {/* Card Description */}
      <p className="mt-2 text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:text-[17px]">
        {description}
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
    </motion.div>
  );
};

/* ---------- Section ---------- */

const HEADING_WORDS = ["My", "philosophy"];

const Philosophy = () => {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section className="relative bg-white transition-colors duration-300 dark:bg-[#050505]">
      <div className="relative mx-auto max-w-7xl px-5 py-20 transition-colors duration-300 sm:px-6 sm:py-24 md:px-10 md:py-30">
        {/* Top border: draws itself once when scrolled into view */}
        <AnimatedBorder reduceMotion={reduceMotion} />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          {/* Left: heading and introduction.
              Only the children animate; the sticky wrapper itself is left alone. */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              variants={reduceMotion ? still : leftVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Section Icon */}
              <motion.div
                variants={reduceMotion ? still : iconPopVariants}
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#15919B]/10 text-[#15919B] transition-colors duration-300 dark:bg-teal-400/10 dark:text-teal-300"
              >
                <Lightbulb className="h-5 w-5" strokeWidth={1.75} />
              </motion.div>

              {/* Heading */}
              <motion.h2
                aria-label="My philosophy"
                variants={reduceMotion ? still : headingVariants}
                className="mt-4 text-[28px] font-semibold leading-tight text-[#0F2E33] transition-colors duration-300 dark:text-white sm:text-[34px] lg:text-[40px]"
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

              {/* Accent Line: draws itself, dot pops in */}
              <div className="mt-4 flex items-start justify-start gap-1.5">
                <motion.i
                  variants={reduceMotion ? still : barVariants}
                  style={{ originX: 0 }}
                  className="block h-[3px] w-[120px] rounded-sm bg-gradient-to-r from-[#8fc4dc] to-[#487081] dark:from-[#5bb8e0] dark:to-[#2a7fa3]"
                />
                <motion.b
                  variants={reduceMotion ? still : dotVariants}
                  className="h-1.5 w-1.5 rounded-full bg-[#2a7fa3] dark:bg-[#5bb8e0]"
                />
              </div>

              {/* Introduction */}
              <motion.p
                variants={reduceMotion ? still : fadeUp}
                className="mt-2 max-w-md text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:mt-4 sm:text-[17px]"
              >
                Great code is more than functionality — it reflects clarity,
                structure, and long-term maintainability. Every project is a
                chance to solve meaningful problems and build technology that
                improves people&apos;s lives.
              </motion.p>

              <motion.p
                variants={reduceMotion ? still : fadeUp}
                className="mt-2 max-w-md text-[16px] leading-relaxed text-gray-600 transition-colors duration-300 dark:text-slate-400 sm:mt-4 sm:text-[17px]"
              >
                My goal is software that&apos;s reliable, intuitive, and
                impactful — delivered through simplicity, care, and thoughtful
                design.
              </motion.p>
            </motion.div>
          </div>

          {/* Right: Philosophy Cards */}
          <motion.div
            variants={reduceMotion ? still : gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {philosophyItems.map((item) => (
              <PhilosophyCard
                key={item.title}
                item={item}
                reduceMotion={reduceMotion}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
