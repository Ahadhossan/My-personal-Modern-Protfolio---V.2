// import { motion } from "framer-motion";
// import {
//   ArrowRight,
//   BriefcaseBusiness,
//   Building2,
//   Code2,
//   Mail,
// } from "lucide-react";

// export type HireType = "company" | "project";

// interface HireTypeSelectionProps {
//   onSelect: (type: HireType) => void;
// }

// const HireTypeSelection = ({ onSelect }: HireTypeSelectionProps) => {
//   return (
//     <div className="p-5 sm:p-8">
//       {/* Intro */}
//       <div className="mx-auto max-w-2xl text-center">
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 10,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//         >
//           <p className="text-sm text-slate-400">
//             Choose the option that best matches what you want to discuss.
//           </p>
//         </motion.div>
//       </div>

//       {/* Options */}
//       <div
//         className="
//           mx-auto
//           mt-7
//           grid
//           max-w-3xl
//           grid-cols-1
//           gap-4
//           sm:grid-cols-2
//         "
//       >
//         {/* Company */}
//         <motion.button
//           type="button"
//           onClick={() => onSelect("company")}
//           whileHover={{
//             y: -4,
//           }}
//           whileTap={{
//             scale: 0.98,
//           }}
//           className="
//             group
//             rounded-2xl
//             border
//             border-slate-800
//             bg-slate-900/50
//             p-5
//             text-left

//             transition-all
//             duration-300

//             hover:border-cyan-400/40
//             hover:bg-cyan-400/[0.04]
//           "
//         >
//           <div
//             className="
//               flex
//               h-12
//               w-12
//               items-center
//               justify-center
//               rounded-xl
//               border
//               border-cyan-400/20
//               bg-cyan-400/10
//               text-cyan-400
//             "
//           >
//             <Building2 size={22} />
//           </div>

//           <div className="mt-5 flex items-start justify-between gap-4">
//             <div>
//               <h3 className="text-base font-semibold text-white">
//                 Company Opportunity
//               </h3>

//               <p className="mt-2 text-sm leading-6 text-slate-400">
//                 Looking to hire me for a full-time, part-time, remote, or
//                 contract role?
//               </p>
//             </div>

//             <ArrowRight
//               size={18}
//               className="
//                 mt-1
//                 shrink-0
//                 text-slate-600
//                 transition-all
//                 duration-300
//                 group-hover:translate-x-1
//                 group-hover:text-cyan-400
//               "
//             />
//           </div>
//         </motion.button>

//         {/* Project */}
//         <motion.button
//           type="button"
//           onClick={() => onSelect("project")}
//           whileHover={{
//             y: -4,
//           }}
//           whileTap={{
//             scale: 0.98,
//           }}
//           className="
//             group
//             rounded-2xl
//             border
//             border-slate-800
//             bg-slate-900/50
//             p-5
//             text-left

//             transition-all
//             duration-300

//             hover:border-cyan-400/40
//             hover:bg-cyan-400/[0.04]
//           "
//         >
//           <div
//             className="
//               flex
//               h-12
//               w-12
//               items-center
//               justify-center
//               rounded-xl
//               border
//               border-cyan-400/20
//               bg-cyan-400/10
//               text-cyan-400
//             "
//           >
//             <Code2 size={22} />
//           </div>

//           <div className="mt-5 flex items-start justify-between gap-4">
//             <div>
//               <h3 className="text-base font-semibold text-white">
//                 Start a Project
//               </h3>

//               <p className="mt-2 text-sm leading-6 text-slate-400">
//                 Have a website, web app, dashboard, or UI project you want to
//                 build?
//               </p>
//             </div>

//             <ArrowRight
//               size={18}
//               className="
//                 mt-1
//                 shrink-0
//                 text-slate-600
//                 transition-all
//                 duration-300
//                 group-hover:translate-x-1
//                 group-hover:text-cyan-400
//               "
//             />
//           </div>
//         </motion.button>
//       </div>

//       {/* Direct Email */}
//       <div className="mt-8 text-center">
//         <p className="text-xs text-slate-500">Prefer email?</p>

//         <a
//           href="mailto:ahadm3016@gmail.com"
//           className="
//             mt-2
//             inline-flex
//             items-center
//             gap-2
//             text-sm
//             font-medium
//             text-cyan-400
//             transition
//             hover:text-cyan-300
//           "
//         >
//           <Mail size={15} />
//           ahadm3016@gmail.com
//         </a>
//       </div>

//       {/* Bottom */}
//       <div className="mt-7 flex justify-center">
//         <div
//           className="
//             flex
//             items-center
//             gap-2
//             text-xs
//             text-slate-600
//           "
//         >
//           <BriefcaseBusiness size={13} />
//           Let's build something meaningful.
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HireTypeSelection;

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  Code2,
  Mail,
  type LucideIcon,
} from "lucide-react";

export type HireType = "company" | "project";

interface HireTypeSelectionProps {
  onSelect: (type: HireType) => void;
}

interface Option {
  type: HireType;
  title: string;
  description: string;
  icon: LucideIcon;
}

const options: Option[] = [
  {
    type: "company",
    title: "Company Opportunity",
    description:
      "Looking to hire me for a full-time, part-time, remote, or contract role?",
    icon: Building2,
  },
  {
    type: "project",
    title: "Start a Project",
    description:
      "Have a website, web app, dashboard, or UI project you want to build?",
    icon: Code2,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants (opacity + transform only) ---------- */

// Reduced-motion fallback: everything is simply visible
const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

// Everything arrives in order: intro, the two cards, email, footer line
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const cardsGrid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
      // the icon and text follow once the card has landed
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
};

const iconPop: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -30 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 300, damping: 14 },
  },
};

const cardText: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const HireTypeSelection = ({ onSelect }: HireTypeSelectionProps) => {
  const reduceMotion = Boolean(useReducedMotion());

  const v = (variants: Variants) => (reduceMotion ? still : variants);

  return (
    <motion.div
      variants={v(container)}
      initial="hidden"
      animate="visible"
      className="p-5 sm:p-8"
    >
      {/* Intro */}
      <div className="mx-auto max-w-2xl text-center">
        <motion.p variants={v(fadeUp)} className="text-sm text-slate-400">
          Choose the option that best matches what you want to discuss.
        </motion.p>
      </div>

      {/* Options */}
      <motion.div
        variants={v(cardsGrid)}
        className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {options.map(({ type, title, description, icon: Icon }) => (
          <motion.button
            key={type}
            type="button"
            onClick={() => onSelect(type)}
            variants={v(cardVariants)}
            whileHover={
              reduceMotion
                ? undefined
                : {
                    y: -5,
                    transition: { type: "spring", stiffness: 300, damping: 20 },
                  }
            }
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="
              group relative cursor-pointer overflow-hidden rounded-2xl
              border border-slate-800 bg-slate-900/50 p-5 text-left
              transition-[border-color,background-color,box-shadow] duration-300
              hover:border-cyan-400/40 hover:bg-cyan-400/[0.04]
              hover:shadow-[0_18px_40px_-18px_rgba(34,211,238,0.35)]
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-cyan-400/60
            "
          >
            {/* Shine that sweeps across the card on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%] motion-reduce:hidden"
            />

            <motion.div
              variants={v(iconPop)}
              className="
                relative flex h-12 w-12 items-center justify-center
                rounded-xl border border-cyan-400/20 bg-cyan-400/10
                text-cyan-400
                transition-[transform,background-color,border-color] duration-300
                group-hover:-rotate-6 group-hover:scale-110
                group-hover:border-cyan-400/40 group-hover:bg-cyan-400/20
              "
            >
              <Icon size={22} />
            </motion.div>

            <motion.div
              variants={v(cardText)}
              className="relative mt-5 flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="text-base font-semibold text-white">{title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {description}
                </p>
              </div>

              <ArrowRight
                size={18}
                className="
                  mt-1 shrink-0 text-slate-600
                  transition-all duration-300
                  group-hover:translate-x-1 group-hover:text-cyan-400
                "
              />
            </motion.div>

            {/* Bottom accent line that draws on hover */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400/70 transition-all duration-500 ease-out group-hover:w-full"
            />
          </motion.button>
        ))}
      </motion.div>

      {/* Direct Email */}
      <motion.div variants={v(fadeUp)} className="mt-8 text-center">
        <p className="text-xs text-slate-500">Prefer email?</p>

        <motion.a
          href="mailto:ahadm3016@gmail.com"
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          className="
            group/mail mt-2 inline-flex items-center gap-2
            text-sm font-medium text-cyan-400
            transition-colors hover:text-cyan-300
          "
        >
          <Mail
            size={15}
            className="transition-transform duration-300 group-hover/mail:-rotate-12 group-hover/mail:scale-110"
          />
          ahadm3016@gmail.com
        </motion.a>
      </motion.div>

      {/* Bottom */}
      <motion.div variants={v(fadeUp)} className="mt-7 flex justify-center">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <BriefcaseBusiness size={13} />
          Let&apos;s build something meaningful.
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HireTypeSelection;
