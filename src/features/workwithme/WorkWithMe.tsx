import React from "react";
import {
  ArrowRight,
  Building2,
  Check,
  Clock3,
  Globe2,
  Lightbulb,
  Link2,
  MapPin,
  RefreshCw,
  Users,
} from "lucide-react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import SectionEyebrow from "../../common/SectionEyebrow";

type Accent = "blue" | "purple" | "green";

type WorkOption = {
  title: string;
  description: string;
  details: string;
  icon: React.ElementType;
  accent: Accent;
  preferred?: boolean;
  features: string[];
};

const workOptions: WorkOption[] = [
  {
    title: "Remote",
    description: "Work from anywhere, stay connected.",
    details:
      "I'm open to remote work and enjoy collaborating with teams and clients across different time zones.",
    icon: Globe2,
    accent: "blue",
    preferred: true,
    features: ["Global collaboration", "Flexible schedule", "Fully remote"],
  },
  {
    title: "On-site",
    description: "Be part of the team, in person.",
    details: "Available for on-site opportunities based in Dhaka, Bangladesh.",
    icon: Building2,
    accent: "purple",
    features: [
      "Team collaboration",
      "Direct communication",
      "Office environment",
    ],
  },
  {
    title: "Hybrid",
    description: "The best of both worlds.",
    details:
      "Open to hybrid roles that combine remote work with on-site collaboration when needed.",
    icon: RefreshCw,
    accent: "green",
    features: [
      "Flexible working style",
      "Better work-life balance",
      "On-site when required",
    ],
  },
];

const infoItems = [
  { label: "Location", value: "Dhaka, Bangladesh", icon: MapPin },
  { label: "Timezone", value: "GMT+6 (BST)", icon: Clock3 },
  { label: "Collaboration", value: "Remote · On-site · Hybrid", icon: Link2 },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------- Variants (opacity + transform only: cheap to run) ---------- */

// Reduced-motion fallback: everything is simply visible
const still: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const heroContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 16 },
  },
};

const headingVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const lineVariants: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.8, ease: EASE } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const cardsGrid: Variants = {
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
      duration: 0.75,
      ease: EASE,
      // icon, text and features follow once the card has landed
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
};

const cardItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const featureList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const featureItem: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

const checkPop: Variants = {
  hidden: { scale: 0 },
  visible: {
    scale: 1,
    transition: { type: "spring", stiffness: 500, damping: 14 },
  },
};

const infoList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

/* ---------- Accent styles (light + dark) ---------- */

const accentStyles: Record<
  Accent,
  { wrap: string; card: string; icon: string; check: string; button: string }
> = {
  blue: {
    wrap: "bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 shadow-[0_12px_35px_rgba(59,130,246,0.14)] dark:shadow-[0_12px_35px_rgba(59,130,246,0.22)]",
    card: "bg-gradient-to-br from-white via-blue-50/50 to-white dark:from-slate-900 dark:via-blue-950/40 dark:to-slate-900",
    icon: "border-blue-200 bg-blue-50 text-blue-600 shadow-[0_8px_20px_rgba(59,130,246,0.10)] dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-300 dark:shadow-none",
    check: "bg-blue-500",
    button:
      "border-blue-200 bg-blue-50 text-blue-600 hover:border-blue-300 hover:bg-blue-100 focus-visible:ring-blue-400 dark:border-blue-400/30 dark:bg-blue-400/10 dark:text-blue-300 dark:hover:border-blue-400/50 dark:hover:bg-blue-400/20 dark:focus-visible:ring-offset-slate-900",
  },
  purple: {
    wrap: "bg-slate-200 shadow-[0_12px_35px_rgba(15,23,42,0.06)] dark:bg-white/10 dark:shadow-[0_12px_35px_rgba(0,0,0,0.4)]",
    card: "bg-white dark:bg-slate-900",
    icon: "border-purple-200 bg-purple-50 text-purple-600 shadow-[0_8px_20px_rgba(168,85,247,0.08)] dark:border-purple-400/30 dark:bg-purple-400/10 dark:text-purple-300 dark:shadow-none",
    check: "bg-slate-500 dark:bg-slate-500",
    button:
      "border-purple-200 bg-purple-50 text-purple-600 hover:border-purple-300 hover:bg-purple-100 focus-visible:ring-purple-400 dark:border-purple-400/30 dark:bg-purple-400/10 dark:text-purple-300 dark:hover:border-purple-400/50 dark:hover:bg-purple-400/20 dark:focus-visible:ring-offset-slate-900",
  },
  green: {
    wrap: "bg-gradient-to-br from-emerald-400 via-emerald-300 to-teal-400 shadow-[0_12px_35px_rgba(16,185,129,0.10)] dark:from-emerald-500 dark:via-emerald-400 dark:to-teal-500 dark:shadow-[0_12px_35px_rgba(16,185,129,0.18)]",
    card: "bg-gradient-to-br from-white via-emerald-50/40 to-white dark:from-slate-900 dark:via-emerald-950/30 dark:to-slate-900",
    icon: "border-emerald-200 bg-emerald-50 text-emerald-600 shadow-[0_8px_20px_rgba(16,185,129,0.08)] dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300 dark:shadow-none",
    check: "bg-emerald-500",
    button:
      "border-emerald-200 bg-emerald-50 text-emerald-600 hover:border-emerald-300 hover:bg-emerald-100 focus-visible:ring-emerald-400 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-400/20 dark:focus-visible:ring-offset-slate-900",
  },
};

/* ---------- Fit-to-width scaling for the fixed-size illustration ---------- */

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function useFitScale(baseWidth: number) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / baseWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseWidth]);

  return { ref, scale };
}

/* ---------- Float card ---------- */

type FloatCardProps = {
  className: string;
  icon: React.ReactNode;
  line1: string;
  line2: string;
  border: string;
  glow: string;
  iconBox: string;
  index: number;
  active: boolean;
  reduceMotion: boolean;
};

function FloatCard({
  className,
  icon,
  line1,
  line2,
  border,
  glow,
  iconBox,
  index,
  active,
  reduceMotion,
}: FloatCardProps) {
  return (
    // Outer element: drops in once. Inner element: bobs gently while on screen.
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: -16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 16,
        delay: 0.5 + index * 0.12,
      }}
      className={`absolute z-20 ${className}`}
    >
      <motion.div
        animate={!reduceMotion && active ? { y: [0, -6, 0] } : { y: 0 }}
        transition={{
          duration: 4 + index * 0.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.4,
        }}
        className={`rounded-xl border bg-white/90 px-3.5 py-2.5 shadow-[0_12px_35px_rgba(15,23,42,0.10)] dark:bg-slate-900/90 ${border} ${glow}`}
      >
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconBox}`}
          >
            {icon}
          </div>
          <div className="leading-tight">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {line1}
            </p>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {line2}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Laptop SVG ---------- */

function LaptopSvg({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 420 270"
      fill="none"
      className="absolute left-[90px] top-[105px] z-10 w-[350px]"
      aria-hidden
      // The laptop rises into place
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
    >
      <defs>
        <radialGradient id="wwm-screen" cx="50%" cy="50%" r="65%">
          <stop offset="0" stopColor="#3b4fd8" />
          <stop offset="0.5" stopColor="#1a1f5c" />
          <stop offset="1" stopColor="#0b1030" />
        </radialGradient>
        <linearGradient id="wwm-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b5563" />
          <stop offset="1" stopColor="#1f2937" />
        </linearGradient>
        <filter id="wwm-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="wwm-codeglow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse
        cx="215"
        cy="248"
        rx="190"
        ry="22"
        fill="#7c3aed"
        opacity="0.25"
        filter="url(#wwm-blur)"
      />
      <polygon
        points="112,34 296,18 286,158 96,172"
        fill="#3b5bff"
        opacity="0.30"
        filter="url(#wwm-blur)"
      />
      <polygon
        points="112,34 296,18 286,158 96,172"
        fill="#0b1020"
        stroke="#475569"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon points="121,43 287,28 278,148 107,162" fill="url(#wwm-screen)" />

      {/* The "</>" on the screen draws itself, one stroke after another */}
      <g
        filter="url(#wwm-codeglow)"
        stroke="#8b9cff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="translate(198 95) skewY(-4) translate(-198 -95)"
      >
        {[
          "M170 80 L150 96 L168 112",
          "M207 74 L192 116",
          "M224 82 L244 98 L226 114",
        ].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
              delay: 1.2 + i * 0.25,
            }}
          />
        ))}
      </g>

      <polygon
        points="96,172 286,158 372,212 52,238"
        fill="url(#wwm-base)"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points="52,238 372,212 372,220 52,246"
        fill="#111827"
        stroke="#7c3aed"
        strokeOpacity="0.6"
      />
      <path d="M96 172 L286 158" stroke="#94a3b8" strokeOpacity="0.5" />

      <g
        stroke="#94a3b8"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="6 3"
      >
        <path d="M85 188.5 L307.5 171.5" />
        <path d="M76 202 L325 182" />
        <path d="M67 215 L342 193" />
      </g>

      <polygon
        points="163.6,211.6 248.6,204.8 255.9,215 163.9,222.7"
        fill="#0f172a"
        stroke="#475569"
      />
    </motion.svg>
  );
}

/* ---------- Plant SVG ---------- */

function PlantSvg({
  active,
  reduceMotion,
}: {
  active: boolean;
  reduceMotion: boolean;
}) {
  return (
    // Outer element: grows in from the pot. Inner element: sways very slightly.
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.9 }}
      style={{ originX: 0.5, originY: 1 }}
      className="absolute right-1 top-[165px] z-10 h-[115px] w-[80px]"
    >
      <motion.div
        animate={
          !reduceMotion && active ? { rotate: [-2, 2, -2] } : { rotate: 0 }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: 0.5, originY: 1 }}
        className="h-full w-full"
      >
        <svg
          viewBox="0 0 80 120"
          fill="none"
          className="h-full w-full"
          aria-hidden
        >
          <defs>
            <linearGradient id="wwm-leaf" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6ee7b7" />
              <stop offset="1" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="wwm-pot" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#334155" />
              <stop offset="1" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <path
            d="M40 72 C34 52 30 34 22 14 C38 20 46 44 40 72Z"
            fill="url(#wwm-leaf)"
          />
          <path
            d="M40 72 C46 52 56 34 72 26 C70 46 58 64 40 72Z"
            fill="url(#wwm-leaf)"
          />
          <path
            d="M40 76 C26 70 12 60 6 44 C22 46 36 58 40 76Z"
            fill="url(#wwm-leaf)"
            opacity="0.9"
          />
          <path
            d="M40 72 C42 54 46 38 44 8 C54 28 52 54 40 72Z"
            fill="url(#wwm-leaf)"
            opacity="0.95"
          />
          <path
            d="M18 74 L62 74 L56 116 Q55 118 52 118 L28 118 Q25 118 24 116 Z"
            fill="url(#wwm-pot)"
            stroke="#475569"
            strokeOpacity="0.5"
          />
          <ellipse cx="40" cy="74" rx="22" ry="4" fill="#0b1220" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Hero illustration (scales smoothly to any width) ---------- */

const ART_W = 520;
const ART_H = 330;

function HeroIllustration({ reduceMotion }: { reduceMotion: boolean }) {
  const { ref, scale } = useFitScale(ART_W);

  // Bobbing / swaying only runs while the illustration is on screen
  const active = useInView(ref, { margin: "100px" });

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[520px]"
      style={{ height: ART_H * scale }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: ART_W, height: ART_H, transform: `scale(${scale})` }}
      >
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20" />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          className="absolute left-0 top-[85px] z-10 -rotate-[8deg] text-[21px] leading-6 text-slate-500 dark:text-slate-400"
          style={{ fontFamily: "'Caveat', 'Segoe Script', cursive" }}
        >
          <span className="block">Good ideas</span>
          <span className="block">need great</span>
          <span className="block">collaboration</span>
          <svg
            className="ml-14 mt-1"
            width="55"
            height="30"
            viewBox="0 0 55 30"
            fill="none"
          >
            {/* The little arrow draws itself */}
            <motion.path
              d="M2 2C17 23 30 25 51 19"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1.4 }}
            />
            <motion.path
              d="M42 13L51 19L42 25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={reduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: 2.1 }}
            />
          </svg>
        </motion.div>

        <FloatCard
          index={0}
          active={active}
          reduceMotion={reduceMotion}
          className="left-[160px] top-[70px]"
          icon={<Users size={18} />}
          line1="Build"
          line2="Together"
          border="border-purple-200 dark:border-purple-400/30"
          glow="shadow-[0_10px_35px_rgba(139,92,246,0.12)]"
          iconBox="bg-purple-50 text-purple-600 dark:bg-purple-400/10 dark:text-purple-300"
        />

        <FloatCard
          index={1}
          active={active}
          reduceMotion={reduceMotion}
          className="left-[272px] top-0"
          icon={<Lightbulb size={19} />}
          line1="Solve"
          line2="Problems"
          border="border-cyan-200 dark:border-cyan-400/30"
          glow="shadow-[0_10px_35px_rgba(6,182,212,0.10)]"
          iconBox="bg-cyan-50 text-cyan-600 dark:bg-cyan-400/10 dark:text-cyan-300"
        />

        <FloatCard
          index={2}
          active={active}
          reduceMotion={reduceMotion}
          className="right-0 top-[68px]"
          icon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20v-5" />
              <path d="M10 20v-8" />
              <path d="M16 20v-4" />
              <path d="M3 11l6-5 4 3 7-6" />
              <path d="M15 3h5v5" />
            </svg>
          }
          line1="Create"
          line2="Impact"
          border="border-blue-200 dark:border-blue-400/30"
          glow="shadow-[0_10px_35px_rgba(59,130,246,0.10)]"
          iconBox="bg-blue-50 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300"
        />

        <LaptopSvg reduceMotion={reduceMotion} />
        <PlantSvg active={active} reduceMotion={reduceMotion} />
      </div>
    </div>
  );
}

/* ---------- World map ---------- */

const mapVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, staggerChildren: 0.2, delayChildren: 0.2 },
  },
};

const arcVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

function WorldMap({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <motion.svg
      className="h-full w-full text-blue-300 dark:text-blue-400/60"
      viewBox="0 0 600 230"
      fill="none"
      aria-hidden
      variants={reduceMotion ? still : mapVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <defs>
        <pattern
          id="wwm-dots"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3" cy="3" r="1.1" fill="currentColor" />
        </pattern>
        <mask id="wwm-land">
          <g fill="white">
            <path d="M20 22 L67 16 L142 13 L167 16 L200 32 L208 48 L183 59 L173 72 L165 88 L138 86 L138 99 L153 104 L167 115 L148 110 L125 96 L103 77 L93 64 L93 51 L75 35 L50 32 L25 32 Z" />
            <path d="M167 115 L200 112 L217 128 L242 138 L233 163 L203 189 L187 216 L175 208 L180 176 L183 157 L165 136 L167 128 Z" />
            <path d="M283 70 L285 59 L297 51 L308 45 L317 35 L333 16 L350 14 L367 22 L367 40 L350 56 L347 62 L333 64 L320 67 L300 67 Z" />
            <path d="M272 94 L283 77 L317 69 L353 78 L372 109 L385 110 L367 133 L367 152 L355 171 L333 184 L320 157 L315 130 L315 122 L287 122 L272 106 Z" />
            <path d="M367 22 L400 16 L467 5 L533 13 L583 22 L567 40 L537 56 L517 77 L503 80 L500 93 L480 112 L472 126 L463 115 L453 93 L433 115 L422 96 L412 88 L395 86 L383 80 L372 107 L358 80 L360 70 L347 62 L350 56 L367 40 Z" />
            <path d="M490 163 L508 150 L528 147 L537 146 L550 163 L555 173 L547 189 L530 184 L515 179 L492 182 Z" />
          </g>
        </mask>
      </defs>

      <rect
        width="600"
        height="230"
        fill="url(#wwm-dots)"
        mask="url(#wwm-land)"
        opacity="0.8"
      />

      {/* Connection lines fade in one after another */}
      <g
        stroke="rgba(59,130,246,0.4)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        strokeLinecap="round"
      >
        <motion.path
          variants={reduceMotion ? still : arcVariants}
          d="M451 90 Q310 -10 177 63"
        />
        <motion.path
          variants={reduceMotion ? still : arcVariants}
          d="M451 90 Q380 20 300 46"
        />
        <motion.path
          variants={reduceMotion ? still : arcVariants}
          d="M451 90 Q530 110 552 182"
        />
      </g>

      <circle
        cx="451"
        cy="90"
        r="6"
        fill="none"
        stroke="#60a5fa"
        strokeOpacity="0.5"
      >
        <animate
          attributeName="r"
          values="6;20"
          dur="2.2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke-opacity"
          values="0.5;0"
          dur="2.2s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="451" cy="90" r="5" fill="#3b82f6" />
      <circle cx="451" cy="90" r="2" fill="white" />
      <path d="M470 74 L455 86" stroke="rgba(59,130,246,0.35)" />
      <rect
        x="462"
        y="52"
        width="78"
        height="24"
        rx="7"
        className="fill-blue-50 stroke-blue-200 dark:fill-slate-800 dark:stroke-blue-400/40"
      />
      <text
        x="501"
        y="68"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        className="fill-blue-600 dark:fill-blue-300"
      >
        Dhaka, BD
      </text>
    </motion.svg>
  );
}

/* ---------- Work option card ---------- */

function WorkOptionCard({
  option,
  onSelect,
  reduceMotion,
}: {
  option: WorkOption;
  onSelect?: () => void;
  reduceMotion: boolean;
}) {
  const Icon = option.icon;
  const styles = accentStyles[option.accent];

  return (
    <motion.div
      variants={reduceMotion ? still : cardVariants}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -5,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }
      }
      className={`group h-full rounded-2xl transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] dark:hover:shadow-[0_18px_45px_rgba(0,0,0,0.5)] ${
        option.preferred ? "p-[2px]" : "p-px"
      } ${styles.wrap}`}
    >
      <div
        className={`relative flex h-full min-h-[300px] flex-col rounded-[14px] p-5 sm:min-h-[340px] sm:p-6 ${styles.card}`}
      >
        {option.preferred && (
          <motion.span
            variants={reduceMotion ? still : popIn}
            className="absolute right-4 top-4 rounded-full border border-purple-200 bg-purple-50 px-2.5 py-1 text-[10px] font-semibold text-purple-600 dark:border-purple-400/30 dark:bg-purple-400/10 dark:text-purple-300 sm:right-5 sm:top-5 sm:px-3 sm:text-[11px]"
          >
            Preferred
          </motion.span>
        )}

        <motion.div
          variants={reduceMotion ? still : popIn}
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full border transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 sm:mb-5 sm:h-14 sm:w-14 ${styles.icon}`}
        >
          <Icon
            size={24}
            strokeWidth={1.8}
            className="sm:h-[26px] sm:w-[26px]"
          />
        </motion.div>

        <motion.div
          variants={reduceMotion ? still : cardItem}
          className="min-w-0"
        >
          <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
            {option.title}
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">
            {option.description}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-400 sm:mt-4">
            {option.details}
          </p>
        </motion.div>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <motion.ul
            variants={reduceMotion ? still : featureList}
            className="min-w-0 space-y-2.5 sm:space-y-3"
          >
            {option.features.map((feature) => (
              <motion.li
                key={feature}
                variants={reduceMotion ? still : featureItem}
                className="flex min-w-0 items-start gap-2.5 text-sm leading-5 text-slate-600 dark:text-slate-300 sm:items-center sm:gap-3"
              >
                <motion.span
                  variants={reduceMotion ? still : checkPop}
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full sm:mt-0 ${styles.check}`}
                >
                  <Check size={10} strokeWidth={3} className="text-white" />
                </motion.span>
                <span className="min-w-0 break-words">{feature}</span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.button
            type="button"
            onClick={onSelect}
            aria-label={`Select ${option.title}`}
            whileHover={reduceMotion ? undefined : { scale: 1.1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={`flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles.button}`}
          >
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- Main component ---------- */

export default function WorkWithMe() {
  const reduceMotion = Boolean(useReducedMotion());

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const lastIndex = workOptions.length - 1;

  const v = (variants: Variants) => (reduceMotion ? still : variants);

  return (
    <section
      id="work-with-me"
      className="relative overflow-hidden bg-white text-slate-900 transition-colors duration-300 dark:bg-[#050505] dark:text-slate-100"
    >
      {/* Background glows (static) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-[-150px] top-20 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl dark:bg-blue-500/10" />
        <div className="absolute right-[-150px] top-96 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl dark:bg-purple-500/10" />
        <div className="absolute left-1/2 top-[45%] h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/[0.025] blur-3xl dark:bg-emerald-500/[0.06]" />
      </div>

      <div className="relative">
        {/* HERO */}
        <div className="border-b border-slate-200 transition-colors duration-300 dark:border-white/10">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-8 pt-20 sm:gap-10 sm:px-6 sm:pb-10 sm:pt-24 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:pb-12">
            <motion.div
              variants={v(heroContainer)}
              initial="hidden"
              animate="visible"
              className="min-w-0"
            >
              <SectionEyebrow label="Work With Me" />

              <motion.h1
                aria-label="Let’s Build Something Great Together"
                variants={v(headingVariants)}
                className="text-[2rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-slate-950 dark:text-white min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[clamp(2.4rem,4.1vw,3.4rem)]"
              >
                <span
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.1em]"
                >
                  <motion.span variants={v(lineVariants)} className="block">
                    Let’s Build Something
                  </motion.span>
                </span>
                <span
                  aria-hidden="true"
                  className="block overflow-hidden pb-[0.15em]"
                >
                  <motion.span
                    variants={v(lineVariants)}
                    className="block bg-gradient-to-r from-[#15919B] via-indigo-600 to-purple-600 bg-clip-text text-transparent dark:from-sky-400 dark:via-indigo-400 dark:to-purple-400"
                  >
                    Great Together
                  </motion.span>
                </span>
              </motion.h1>

              <motion.p
                variants={v(fadeUp)}
                className="mt-5 max-w-[34rem] text-[0.95rem] leading-7 text-slate-600 dark:text-slate-400 sm:mt-6 sm:text-base sm:leading-7 lg:text-[1.05rem] lg:leading-8 xl:text-lg"
              >
                I’m open to opportunities that match my skills, experience, and
                passion for building impactful digital products. Whether it’s
                remote, on-site, or hybrid — I’m flexible and ready to
                collaborate with great teams and clients.
              </motion.p>
            </motion.div>

            <div className="min-w-0">
              <HeroIllustration reduceMotion={reduceMotion} />
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
          <motion.div
            variants={v(heroContainer)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="max-w-2xl"
          >
            <motion.p
              variants={v(fadeUp)}
              className="text-[10px] font-semibold tracking-[0.2em] text-[#15919B] sm:text-xs"
            >
              WORK PREFERENCES
            </motion.p>
            <motion.h2
              variants={v(fadeUp)}
              className="mt-2 text-balance text-[1.65rem] font-semibold leading-tight tracking-tight text-slate-950 dark:text-white min-[400px]:text-[1.8rem] sm:text-3xl lg:text-4xl"
            >
              How would you like to work?
            </motion.h2>
            <motion.p
              variants={v(fadeUp)}
              className="mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400 sm:mt-3 sm:text-base sm:leading-7"
            >
              I’m comfortable with different work environments and always open
              to flexible collaboration.
            </motion.p>
          </motion.div>

          {/* Cards: 1 col → 2 col (last card centered) → 3 col */}
          <motion.div
            variants={v(cardsGrid)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          >
            {workOptions.map((option, i) => (
              <div
                key={option.title}
                className={
                  i === lastIndex && workOptions.length % 2 === 1
                    ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)] lg:col-span-1 lg:mx-0 lg:w-full"
                    : ""
                }
              >
                <WorkOptionCard
                  option={option}
                  onSelect={scrollToContact}
                  reduceMotion={reduceMotion}
                />
              </div>
            ))}
          </motion.div>

          {/* Info panel */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 40 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-[0_15px_50px_rgba(15,23,42,0.06)] transition-colors duration-300 dark:border-white/10 dark:bg-slate-900/80 dark:shadow-[0_15px_50px_rgba(0,0,0,0.5)] sm:mt-10 sm:p-8 lg:mt-12"
          >
            <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl dark:bg-blue-500/10" />

            <div className="relative z-10 lg:pr-[38%] xl:pr-[46%]">
              <motion.div
                variants={v(infoList)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className="grid gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200 dark:sm:divide-white/10 lg:grid-cols-1 lg:divide-x-0 lg:divide-y dark:lg:divide-white/10 xl:grid-cols-3 xl:divide-x xl:divide-y-0"
              >
                {infoItems.map(({ label, value, icon: Icon }) => (
                  <motion.div
                    key={label}
                    variants={v(fadeUp)}
                    className="group flex min-w-0 items-center gap-3 sm:px-4 sm:first:pl-0 sm:last:pr-0 lg:px-0 lg:py-3 lg:first:pt-0 lg:last:pb-0 xl:px-5 xl:py-0 xl:first:pl-0 xl:last:pr-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-blue-100 bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300 sm:h-11 sm:w-11">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
                        {label}
                      </p>
                      <p className="mt-0.5 break-words text-sm font-semibold leading-5 text-slate-900 dark:text-white">
                        {value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="pointer-events-none mt-5 h-32 opacity-90 sm:mt-6 sm:h-44 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[38%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)] xl:w-[46%]">
              <WorldMap reduceMotion={reduceMotion} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
