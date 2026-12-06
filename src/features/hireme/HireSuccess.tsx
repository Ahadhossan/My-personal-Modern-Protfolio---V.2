"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowLeft, Home, Mail, Sparkles } from "lucide-react";

type SubmittedType = "company" | "project" | null;

interface HireSuccessProps {
  submittedType: SubmittedType;
  onClose: () => void;
  onBackToForm?: () => void;
}

interface NextStep {
  step: string;
  title: string;
  detail: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const containerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: EASE,
      when: "beforeChildren",
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: EASE },
  },
};

const stepsListVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const stepItemVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: EASE },
  },
};

const STEPS_BY_TYPE: Record<"company" | "project", NextStep[]> = {
  company: [
    {
      step: "01",
      title: "Role & JD Review",
      detail:
        "I'll carefully review the position, stack fit, and any attached brief within 24 hours.",
    },
    {
      step: "02",
      title: "Direct Email Follow-up",
      detail:
        "You'll get a personal reply with my availability, CV, and relevant work samples.",
    },
  ],
  project: [
    {
      step: "01",
      title: "Scope & Document Review",
      detail:
        "I'll go through your goals, timeline, and attached documents within 24 hours.",
    },
    {
      step: "02",
      title: "Tailored Reply & Estimate",
      detail:
        "I'll reply via email with clarifying questions, an approach, and a rough timeline.",
    },
    {
      step: "03",
      title: "Discovery Call & Kickoff",
      detail:
        "Once we align on milestones and budget, we'll lock in the plan and start building.",
    },
  ],
};

const HireSuccess = ({
  submittedType,
  onClose,
  onBackToForm,
}: HireSuccessProps) => {
  const reduceMotion = Boolean(useReducedMotion());
  const isCompany = submittedType === "company";
  const nextSteps = isCompany ? STEPS_BY_TYPE.company : STEPS_BY_TYPE.project;

  return (
    <motion.div
      key="success"
      role="status"
      variants={reduceMotion ? still : containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="
        relative
        overflow-hidden
        px-5
        py-10
        text-center
        sm:px-10
        sm:py-14
      "
    >
      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-8 -z-10 h-44 w-44 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl"
      />

      {/* Self-Drawing Success Icon with Pulse Ring */}
      <motion.div
        variants={reduceMotion ? still : itemVariants}
        className="relative mx-auto flex h-20 w-20 items-center justify-center"
      >
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              repeatDelay: 1.2,
              ease: "easeOut",
            }}
            className="absolute inset-0 rounded-full border border-cyan-400/40"
          />
        )}

        <div
          className="
            relative
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            border
            border-cyan-400/30
            bg-gradient-to-br
            from-cyan-400/15
            to-blue-500/10
            shadow-[0_0_30px_rgba(34,211,238,0.18)]
          "
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill="none"
            aria-hidden="true"
          >
            <motion.circle
              cx="20"
              cy="20"
              r="17"
              stroke="#22d3ee"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.35"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, ease: EASE }}
            />
            <motion.path
              d="M12.5 20.5 L17.8 25.8 L28 14.5"
              stroke="#22d3ee"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
            />
          </svg>
        </div>
      </motion.div>

      {/* Submission Type Pill */}
      <motion.div
        variants={reduceMotion ? still : itemVariants}
        className="mt-6 flex justify-center"
      >
        <span
          className="
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-cyan-400/20
            bg-cyan-400/10
            px-3
            py-1
            text-xs
            font-medium
            text-cyan-300
          "
        >
          <Sparkles size={13} />
          {isCompany
            ? "Company Opportunity Confirmed"
            : "Project Request Confirmed"}
        </span>
      </motion.div>

      {/* Title */}
      <motion.h3
        variants={reduceMotion ? still : itemVariants}
        className="
          mt-4
          text-2xl
          font-bold
          tracking-tight
          text-white
          sm:text-3xl
        "
      >
        {isCompany ? "Opportunity Details Sent!" : "Project Request Sent!"}
      </motion.h3>

      {/* Description */}
      <motion.p
        variants={reduceMotion ? still : itemVariants}
        className="
          mx-auto
          mt-3
          max-w-md
          text-sm
          leading-6
          text-slate-400
        "
      >
        {isCompany
          ? "Thanks for reaching out! Your role inquiry is now in my inbox — I typically respond within 24 hours."
          : "Thanks for sharing your idea! Your project brief is in my inbox — I typically respond within 24 hours."}
      </motion.p>

      {/* Next Steps Timeline Card */}
      <motion.div
        variants={reduceMotion ? still : itemVariants}
        className="
          mx-auto
          mt-8
          max-w-lg
          rounded-2xl
          border
          border-cyan-400/20
          bg-slate-900/70
          p-5
          text-left
          shadow-[0_12px_40px_rgba(15,23,42,0.45)]
          backdrop-blur-sm
          sm:p-6
        "
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-xl
                border
                border-cyan-400/20
                bg-cyan-400/10
                text-cyan-400
              "
            >
              <Mail size={18} />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                What happens next?
              </h4>
              <p className="text-xs text-slate-400">
                {isCompany
                  ? "Typical hiring response workflow"
                  : "How we'll move your project forward"}
              </p>
            </div>
          </div>

          <span className="hidden rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 sm:inline-flex">
            Avg. reply &lt; 24h
          </span>
        </div>

        <motion.div
          variants={reduceMotion ? still : stepsListVariants}
          className="relative mt-5 space-y-4 pl-1"
        >
          {/* Vertical Connecting Line */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/20 to-transparent"
          />

          {nextSteps.map(({ step, title, detail }) => (
            <motion.div
              key={step}
              variants={reduceMotion ? still : stepItemVariants}
              className="relative flex items-start gap-3.5"
            >
              <span
                className="
                  relative
                  z-10
                  mt-0.5
                  flex
                  h-6
                  w-6
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-cyan-400/35
                  bg-slate-950
                  text-[10px]
                  font-bold
                  text-cyan-400
                "
              >
                {step}
              </span>

              <div>
                <p className="text-xs font-semibold text-slate-100 sm:text-[13px]">
                  {title}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-slate-400">
                  {detail}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        variants={reduceMotion ? still : itemVariants}
        className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        {onBackToForm && (
          <motion.button
            type="button"
            onClick={onBackToForm}
            whileHover={reduceMotion ? undefined : { scale: 1.02, y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 28 }}
            className="
              group
              inline-flex
              w-full
              cursor-pointer
              items-center
              justify-center
              gap-2
              rounded-full
              border
              border-cyan-400/30
              bg-cyan-400/10
              px-6
              py-3
              text-sm
              font-semibold
              text-cyan-300
              transition-colors
              hover:border-cyan-400/60
              hover:bg-cyan-400/15
              sm:w-auto
            "
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            {isCompany ? "Back to Company Form" : "Back to Project Form"}
          </motion.button>
        )}

        <motion.button
          type="button"
          onClick={onClose}
          whileHover={reduceMotion ? undefined : { scale: 1.02, y: -1 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          transition={{ type: "spring", stiffness: 450, damping: 28 }}
          className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#1E5470] to-[#2a7fa3] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2a7fa3]/20 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#2a7fa3]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a7fa3] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 sm:w-auto sm:py-4 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <Home
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          />
          Back to Portfolio
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default HireSuccess;
