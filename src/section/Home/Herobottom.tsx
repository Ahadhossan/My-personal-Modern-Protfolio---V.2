import React, { useRef } from "react";
import type { IconType } from "react-icons";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  SiDocker,
  SiFigma,
  SiReact,
  SiCapacitor,
  SiJavascript,
  SiJenkins,
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiGrafana,
  SiHono,
  SiVuedotjs,
} from "react-icons/si";

type Skill = { name: string; Icon: IconType; color: string };

const skills: Skill[] = [
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
  { name: "React JS", Icon: SiReact, color: "#61DAFB" },
  { name: "Capacitor JS", Icon: SiCapacitor, color: "#53B9FF" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Jenkins", Icon: SiJenkins, color: "#D33833" },
  { name: "Next JS", Icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Grafana", Icon: SiGrafana, color: "#F46800" },
  { name: "Hono JS", Icon: SiHono, color: "#FF6A2B" },
  { name: "Vue JS", Icon: SiVuedotjs, color: "#42B883" },
];

const rowA = skills;
const rowB = [...skills.slice(6), ...skills.slice(0, 6)];

const EASE = [0.22, 1, 0.36, 1] as const;

// Each row slides in from its own side (opposite directions)
const rowVariants: Variants = {
  hidden: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  visible: (dir: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: EASE, delay: dir > 0 ? 0 : 0.15 },
  }),
};

const Chip: React.FC<{ skill: Skill; reduceMotion: boolean }> = ({
  skill,
  reduceMotion,
}) => (
  <motion.div
    // Lifts slightly and glows in the skill's own brand colour
    whileHover={
      reduceMotion
        ? undefined
        : {
            y: -4,
            scale: 1.05,
            borderColor: `${skill.color}99`,
            boxShadow: `0 8px 24px -8px ${skill.color}80`,
            transition: { type: "spring", stiffness: 380, damping: 20 },
          }
    }
    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
    className="group flex shrink-0 cursor-pointer items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-2 pr-5 transition-colors hover:bg-white/[0.08]"
  >
    <span
      className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 ease-out group-hover:rotate-[360deg]"
      style={{ backgroundColor: `${skill.color}22` }}
    >
      <skill.Icon size={20} color={skill.color} />
    </span>
    <span className="text-base font-medium text-slate-200 transition-colors group-hover:text-white">
      {skill.name}
    </span>
  </motion.div>
);

const Row: React.FC<{
  items: Skill[];
  reverse?: boolean;
  duration?: number;
  dir: number;
  reduceMotion: boolean;
}> = ({ items, reverse = false, duration = 35, dir, reduceMotion }) => (
  <motion.div
    custom={dir}
    variants={reduceMotion ? undefined : rowVariants}
  >
    {/* py leaves room for the chips to lift without being clipped */}
    <div
      className="marquee-mask overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
      }}
    >
      <div
        className="marquee-track flex w-max gap-4 pr-4"
        style={{
          animation: `marquee ${duration}s linear infinite ${
            reverse ? "reverse" : "normal"
          }`,
        }}
      >
        {[...items, ...items].map((skill, i) => (
          <Chip
            key={`${skill.name}-${i}`}
            skill={skill}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </div>
  </motion.div>
);

const Herobottom = () => {
  const reduceMotion = Boolean(useReducedMotion());

  const sectionRef = useRef<HTMLElement | null>(null);

  // Pause the marquee while the strip is off-screen (saves CPU/GPU)
  const onScreen = useInView(sectionRef, { margin: "200px" });

  return (
    <motion.section
      ref={sectionRef}
      data-paused={onScreen ? "false" : "true"}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
      className="relative w-full overflow-hidden bg-slate-950 py-8"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full" />

      <div className="relative flex flex-col gap-2">
        <Row items={rowA} duration={40} dir={-1} reduceMotion={reduceMotion} />
        <Row
          items={rowB}
          reverse
          duration={45}
          dir={1}
          reduceMotion={reduceMotion}
        />
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-mask:hover .marquee-track { animation-play-state: paused; }
        [data-paused="true"] .marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none !important; }
        }
      `}</style>
    </motion.section>
  );
};

export default Herobottom;