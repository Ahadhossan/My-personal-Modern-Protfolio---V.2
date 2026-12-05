// import { useEffect, useRef, useState } from "react";
// import type { FC, PointerEvent } from "react";
// import {
//   motion,
//   AnimatePresence,
//   animate,
//   useInView,
//   useMotionValue,
//   useReducedMotion,
//   useSpring,
//   useTransform,
//   type MotionValue,
//   type Variants,
// } from "framer-motion";
// import {
//   BadgeCheck,
//   ChevronDown,
//   Code2,
//   Download,
//   ExternalLink,
//   Eye,
//   X,
// } from "lucide-react";
// import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
// import { Typewriter } from "react-simple-typewriter";
// import heroBg from "../../assets/hero.webp";

// const EASE = [0.22, 1, 0.36, 1] as const;

// /* =========================================================
//    VARIANTS
//    Only opacity + transform are animated (no blur, no filters),
//    so the whole hero stays cheap to run.
// ========================================================= */

// // Used when the visitor prefers reduced motion
// const still: Variants = {
//   hidden: { opacity: 1 },
//   show: { opacity: 1 },
// };

// const container: Variants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
// };

// const fadeUp: Variants = {
//   hidden: { opacity: 0, y: 22 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
// };

// // Buttons: a plain, short fade (no slide)
// const fadeIn: Variants = {
//   hidden: { opacity: 0 },
//   show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
// };

// // Heading lines slide up from behind a mask
// const headingVariants: Variants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12 } },
// };

// const lineVariants: Variants = {
//   hidden: { y: "110%" },
//   show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
// };

// const socialListVariants: Variants = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.08 } },
// };

// const socialItemVariants: Variants = {
//   hidden: { opacity: 0, scale: 0.6 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     transition: { type: "spring", stiffness: 300, damping: 16 },
//   },
// };

// // The card slides in from the right and settles with a spring
// const cardVariants: Variants = {
//   hidden: { opacity: 0, x: 48, scale: 0.97 },
//   show: {
//     opacity: 1,
//     x: 0,
//     scale: 1,
//     transition: { type: "spring", stiffness: 120, damping: 20, delay: 0.3 },
//   },
// };

// /* =========================================================
//    CODE CARD CONTENT
// ========================================================= */

// type Token = { text: string; cls: string };

// const KW = "text-[#7fd0ee]"; // keywords
// const VAR = "text-[#5bb8e0]"; // variable names
// const KEY = "text-slate-200"; // object keys
// const STR = "text-emerald-300"; // strings
// const BOOL = "text-amber-300"; // booleans
// const PUN = "text-slate-500"; // punctuation

// const codeLines: Token[][] = [
//   [
//     { text: "const ", cls: KW },
//     { text: "ahad", cls: VAR },
//     { text: " = {", cls: PUN },
//   ],
//   [
//     { text: "  role", cls: KEY },
//     { text: ": ", cls: PUN },
//     { text: '"Frontend Developer"', cls: STR },
//     { text: ",", cls: PUN },
//   ],
//   [
//     { text: "  stack", cls: KEY },
//     { text: ": [", cls: PUN },
//     { text: '"React"', cls: STR },
//     { text: ", ", cls: PUN },
//     { text: '"Next.js"', cls: STR },
//     { text: ", ", cls: PUN },
//     { text: '"TypeScript"', cls: STR },
//     { text: "],", cls: PUN },
//   ],
//   [
//     { text: "  focus", cls: KEY },
//     { text: ": ", cls: PUN },
//     { text: '"Product Excellence"', cls: STR },
//     { text: ",", cls: PUN },
//   ],
//   [
//     { text: "  based", cls: KEY },
//     { text: ": ", cls: PUN },
//     { text: '"Bangladesh"', cls: STR },
//     { text: ",", cls: PUN },
//   ],
//   [
//     { text: "  openToWork", cls: KEY },
//     { text: ": ", cls: PUN },
//     { text: "true", cls: BOOL },
//     { text: ",", cls: PUN },
//   ],
//   [{ text: "};", cls: PUN }],
// ];

// /**
//  * Every token gets a "start" position in one long character count, and every
//  * line gets a start / end. A single number then drives the whole typing
//  * animation: tokens show `progress - start` characters of themselves.
//  * (One extra step per line makes a tiny pause between lines.)
//  */
// type TypedLineMeta = {
//   start: number;
//   end: number;
//   tokens: (Token & { start: number })[];
// };

// let cursorPos = 0;

// const typedLines: TypedLineMeta[] = codeLines.map((tokens) => {
//   const start = cursorPos;

//   const placed = tokens.map((token) => {
//     const tokenStart = cursorPos;
//     cursorPos += token.text.length;
//     return { ...token, start: tokenStart };
//   });

//   const end = cursorPos;
//   cursorPos += 1;

//   return { start, end, tokens: placed };
// });

// const TOTAL_CHARS = cursorPos;

// const SECONDS_PER_CHAR = 0.02;

// const techChips = ["React", "Next.js", "TypeScript", "Tailwind"];

// const socials = [
//   {
//     label: "GitHub",
//     href: "https://github.com/Ahadhossan",
//     Icon: FaGithub,
//   },
//   {
//     label: "LinkedIn",
//     href: "https://www.linkedin.com/in/mdahadhossain/",
//     Icon: FaLinkedin,
//   },
//   {
//     label: "WhatsApp",
//     href: "https://wa.me/8801322959861",
//     Icon: FaWhatsapp,
//   },
// ];

// /* One token: shows only the part of itself that has been "typed" so far.
//    The text lives in a motion value, so typing never re-renders React. */
// const TypedToken: FC<{
//   text: string;
//   cls: string;
//   start: number;
//   progress: MotionValue<number>;
// }> = ({ text, cls, start, progress }) => {
//   const visible = useTransform(progress, (p) =>
//     text.slice(0, Math.max(0, Math.min(text.length, Math.floor(p - start)))),
//   );

//   return <motion.span className={cls}>{visible}</motion.span>;
// };

// /* One line: line number, typed tokens, and the caret while this line is active */
// const TypedLine: FC<{
//   line: TypedLineMeta;
//   index: number;
//   isLast: boolean;
//   progress: MotionValue<number>;
// }> = ({ line, index, isLast, progress }) => {
//   const caretOpacity = useTransform(progress, (p) => {
//     const active = p >= line.start && p <= line.end;
//     return active || (isLast && p > line.end) ? 1 : 0;
//   });

//   return (
//     <div className="flex whitespace-pre">
//       <span className="mr-4 w-4 shrink-0 select-none text-right text-slate-600">
//         {index + 1}
//       </span>

//       <span>
//         {line.tokens.map((token, j) => (
//           <TypedToken
//             key={j}
//             text={token.text}
//             cls={token.cls}
//             start={token.start}
//             progress={progress}
//           />
//         ))}

//         <motion.span
//           aria-hidden="true"
//           style={{ opacity: caretOpacity }}
//           className="ml-0.5 inline-block"
//         >
//           <span className="inline-block h-4 w-[7px] translate-y-[3px] bg-[#5bb8e0] motion-safe:animate-pulse" />
//         </motion.span>
//       </span>
//     </div>
//   );
// };

// /**
//  * The code card. The code types itself, then a "terminal" result appears.
//  * It also tilts a little toward the mouse (springs, mouse only).
//  */
// const CodeCard: FC<{ reduceMotion: boolean; active: boolean }> = ({
//   reduceMotion,
//   active,
// }) => {
//   // Mouse tilt
//   const px = useMotionValue(0.5);
//   const py = useMotionValue(0.5);

//   const spring = { stiffness: 160, damping: 18, mass: 0.6 };
//   const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
//   const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);

//   const onMove = (e: PointerEvent<HTMLDivElement>) => {
//     if (reduceMotion || e.pointerType !== "mouse") return;

//     const rect = e.currentTarget.getBoundingClientRect();

//     px.set((e.clientX - rect.left) / rect.width);
//     py.set((e.clientY - rect.top) / rect.height);
//   };

//   const onLeave = () => {
//     px.set(0.5);
//     py.set(0.5);
//   };

//   // Typing progress: 0 → TOTAL_CHARS, in one motion value
//   const progress = useMotionValue(reduceMotion ? TOTAL_CHARS : 0);
//   const [done, setDone] = useState(reduceMotion);

//   useEffect(() => {
//     if (reduceMotion) {
//       progress.set(TOTAL_CHARS);
//       setDone(true);
//       return;
//     }

//     const controls = animate(progress, TOTAL_CHARS, {
//       duration: TOTAL_CHARS * SECONDS_PER_CHAR,
//       ease: "linear",
//       delay: 1.1,
//       onComplete: () => setDone(true),
//     });

//     return () => controls.stop();
//   }, [reduceMotion, progress]);

//   return (
//     <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
//       {/* Floating badges: gentle bobbing, only while the hero is on screen */}
//       <motion.div
//         aria-hidden="true"
//         animate={!reduceMotion && active ? { y: [0, -8, 0] } : { y: 0 }}
//         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
//         className="absolute -right-2 -top-5 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg shadow-black/30 sm:flex"
//       >
//         <BadgeCheck size={14} className="text-emerald-400" />
//         2+ years experience
//       </motion.div>

//       <motion.div
//         aria-hidden="true"
//         animate={!reduceMotion && active ? { y: [0, 8, 0] } : { y: 0 }}
//         transition={{
//           duration: 6,
//           repeat: Infinity,
//           ease: "easeInOut",
//           delay: 1,
//         }}
//         className="absolute -bottom-5 -left-3 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg shadow-black/30 sm:flex"
//       >
//         <Code2 size={14} className="text-[#5bb8e0]" />
//         Clean, scalable UI
//       </motion.div>

//       {/* The card itself */}
//       <motion.div
//         variants={reduceMotion ? still : cardVariants}
//         onPointerMove={onMove}
//         onPointerLeave={onLeave}
//         style={
//           reduceMotion
//             ? undefined
//             : { rotateX, rotateY, transformPerspective: 1000 }
//         }
//         className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/95 shadow-2xl shadow-black/50"
//       >
//         {/* Window bar */}
//         <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-3">
//           <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
//           <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
//           <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

//           <span className="ml-3 font-mono text-[11px] text-slate-400">
//             ahad.ts
//           </span>
//         </div>

//         {/* Code (decorative, so screen readers get one short description) */}
//         <div
//           role="img"
//           aria-label="A small code snippet describing Ahad: a frontend developer based in Bangladesh, working with React, Next.js and TypeScript."
//           className="px-4 py-5 font-mono text-[12px] leading-7 sm:px-5 sm:text-[13px]"
//         >
//           {typedLines.map((line, i) => (
//             <TypedLine
//               key={i}
//               line={line}
//               index={i}
//               isLast={i === typedLines.length - 1}
//               progress={progress}
//             />
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// /* =========================================================
//    SCROLL CUE
//    A scroll-wheel capsule, a pulse ring and cascading chevrons.
//    Loops only run while the hero is on screen.
// ========================================================= */

// const ScrollCue: FC<{
//   active: boolean;
//   reduceMotion: boolean;
//   onClick: () => void;
// }> = ({ active, reduceMotion, onClick }) => {
//   const run = active && !reduceMotion;

//   return (
//     <motion.button
//       type="button"
//       aria-label="Scroll down"
//       onClick={onClick}
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: 1.6, duration: 0.6, ease: EASE }}
//       whileHover={reduceMotion ? undefined : { y: 3 }}
//       whileTap={reduceMotion ? undefined : { scale: 0.94 }}
//       className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 rounded-full px-3 py-2 text-white/50 transition-colors duration-300 hover:text-white sm:flex"
//     >
//       {/* Capsule with a moving wheel */}
//       <span className="relative flex h-11 w-7 items-start justify-center rounded-full border border-white/25 p-1.5 transition-colors duration-300 group-hover:border-[#5bb8e0]/70 group-hover:bg-[#5bb8e0]/10">
//         {/* Pulse ring that expands and fades */}
//         {!reduceMotion && (
//           <motion.span
//             aria-hidden="true"
//             animate={
//               run
//                 ? { scale: [1, 1.55], opacity: [0.5, 0] }
//                 : { scale: 1, opacity: 0 }
//             }
//             transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
//             className="absolute inset-0 rounded-full border border-[#5bb8e0]"
//           />
//         )}

//         {/* Wheel: slides down, stretches, fades, then restarts */}
//         <motion.span
//           aria-hidden="true"
//           animate={
//             run
//               ? { y: [0, 16], scaleY: [1, 1.7], opacity: [1, 0] }
//               : { y: 0, scaleY: 1, opacity: 1 }
//           }
//           transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
//           style={{ originY: 0 }}
//           className="h-2 w-1 rounded-full bg-white/80 group-hover:bg-[#5bb8e0]"
//         />
//       </span>

//       <span className="text-[9px] font-medium uppercase tracking-[0.22em] transition-[letter-spacing] duration-300 group-hover:tracking-[0.32em]">
//         Scroll
//       </span>

//       {/* Three chevrons that light up one after another, top to bottom */}
//       <span aria-hidden="true" className="-mt-1 flex flex-col items-center">
//         {[0, 1, 2].map((i) => (
//           <motion.span
//             key={i}
//             animate={
//               run
//                 ? { opacity: [0.15, 1, 0.15], y: [0, 2, 0] }
//                 : { opacity: 0.4, y: 0 }
//             }
//             transition={{
//               duration: 1.5,
//               repeat: Infinity,
//               ease: "easeInOut",
//               delay: i * 0.18,
//             }}
//             className="-mt-2 first:mt-0"
//           >
//             <ChevronDown size={14} strokeWidth={1.8} />
//           </motion.span>
//         ))}
//       </span>
//     </motion.button>
//   );
// };

// /* =========================================================
//    HERO COMPONENT
// ========================================================= */

// const Hero: FC = () => {
//   const reduceMotion = Boolean(useReducedMotion());

//   const [openPdf, setOpenPdf] = useState(false);
//   const [pdfLoaded, setPdfLoaded] = useState(false);

//   const sectionRef = useRef<HTMLElement>(null);

//   // Loops (floating badges, scroll cue) only run while the hero is on screen
//   const inView = useInView(sectionRef, { margin: "100px" });

//   /* PDF modal: Escape closes it, page scroll is locked while it is open */
//   useEffect(() => {
//     if (!openPdf) return;

//     setPdfLoaded(false);

//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "Escape") {
//         setOpenPdf(false);
//       }
//     };

//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     window.addEventListener("keydown", onKey);

//     return () => {
//       window.removeEventListener("keydown", onKey);
//       document.body.style.overflow = previousOverflow;
//     };
//   }, [openPdf]);

//   const btnBase =
//     "group relative inline-flex min-h-[48px] items-center justify-center " +
//     "gap-2 overflow-hidden rounded-full px-6 py-3 " +
//     "text-sm font-semibold transition-colors duration-300 " +
//     "focus-visible:outline-none focus-visible:ring-2 " +
//     "focus-visible:ring-[#2a7fa3] focus-visible:ring-offset-2 " +
//     "focus-visible:ring-offset-black sm:px-7 sm:py-3.5";

//   return (
//     <section
//       ref={sectionRef}
//       className="relative flex min-h-[760px] w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-24 text-white sm:px-6 lg:min-h-[100dvh] lg:px-10"
//       style={{ backgroundImage: `url(${heroBg})` }}
//     >
//       {/* Background: all static, nothing here repaints or loops */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 overflow-hidden"
//       >
//         {/* Dark overlay */}
//         <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-black/90" />

//         {/* Two soft colour glows (plain gradients, no blur filter) */}
//         <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full [background:radial-gradient(closest-side,rgba(42,127,163,0.28),transparent)]" />
//         <div className="absolute -bottom-48 -right-32 h-[620px] w-[620px] rounded-full [background:radial-gradient(closest-side,rgba(30,84,112,0.4),transparent)]" />

//         {/* Dot grid, faded toward the edges */}
//         <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

//         {/* Bottom fade into the next section */}
//         <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
//       </div>

//       {/* ===================================================
//           CONTENT: text on the left, code card on the right
//       =================================================== */}
//       <motion.div
//         variants={container}
//         initial="hidden"
//         animate="show"
//         className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
//       >
//         {/* ---------- Left ---------- */}
//         <div className="text-center lg:text-left">
//           {/* Small mono label */}
//           <motion.p
//             variants={reduceMotion ? still : fadeUp}
//             className="mb-4 font-mono text-xs tracking-[0.2em] text-[#5bb8e0] sm:text-sm"
//           >
//             {"// portfolio"}
//           </motion.p>

//           {/* Greeting */}
//           <motion.h1
//             aria-label="Hello, I'm Ahad Hossain"
//             variants={reduceMotion ? still : headingVariants}
//             className="cursor-default text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
//           >
//             <span aria-hidden="true" className="block overflow-hidden pb-1.5">
//               <motion.span
//                 variants={reduceMotion ? still : lineVariants}
//                 className="block"
//               >
//                 Hello, I&apos;m{" "}
//                 <motion.span
//                   // waves a few times, then stops
//                   animate={
//                     reduceMotion
//                       ? undefined
//                       : { rotate: [0, 14, -8, 14, -4, 10, 0] }
//                   }
//                   transition={{
//                     duration: 1.8,
//                     repeat: 2,
//                     repeatDelay: 1.5,
//                     ease: "easeInOut",
//                     delay: 1.2,
//                   }}
//                   style={{ originX: 0.7, originY: 0.7 }}
//                   className="inline-block"
//                 >
//                   👋
//                 </motion.span>
//               </motion.span>
//             </span>

//             <span aria-hidden="true" className="block overflow-hidden pb-2">
//               <motion.span
//                 variants={reduceMotion ? still : lineVariants}
//                 className="block"
//               >
//                 {/* One light sweep across the name, then it settles */}
//                 <motion.span
//                   initial={
//                     reduceMotion ? false : { backgroundPosition: "100% 50%" }
//                   }
//                   animate={{ backgroundPosition: "0% 50%" }}
//                   transition={{ duration: 2.4, delay: 1, ease: EASE }}
//                   className="inline-block bg-gradient-to-r from-[#7fd0ee] via-[#2a7fa3] to-[#5bb8e0] bg-[length:200%_100%] bg-clip-text text-transparent"
//                 >
//                   Ahad Hossain
//                 </motion.span>
//               </motion.span>
//             </span>
//           </motion.h1>

//           {/* Typewriter role */}
//           <motion.p
//             variants={reduceMotion ? still : fadeUp}
//             className="mt-5 min-h-[2rem] cursor-default font-mono text-base text-gray-100 sm:text-lg"
//           >
//             <span className="text-[#5bb8e0]">&gt;</span>{" "}
//             <span className="font-semibold">
//               <Typewriter
//                 words={[
//                   "Web Developer",
//                   "UI Designer",
//                   "Product Excellence Engineer",
//                 ]}
//                 loop
//                 cursor
//                 cursorStyle="▋"
//                 typeSpeed={80}
//                 deleteSpeed={50}
//                 delaySpeed={1500}
//               />
//             </span>
//           </motion.p>

//           {/* Description */}
//           <motion.p
//             variants={reduceMotion ? still : fadeUp}
//             className="mx-auto mt-5 max-w-md cursor-default text-sm leading-relaxed text-gray-400 sm:text-base lg:mx-0"
//           >
//             I build modern, scalable and beautiful web applications with clean
//             UI, smooth UX, and performance-focused architectures.
//           </motion.p>

//           {/* Buttons */}
//           <motion.div
//             variants={reduceMotion ? still : fadeIn}
//             className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 lg:justify-start"
//           >
//             {/* View Resume */}
//             <motion.button
//               type="button"
//               onClick={() => setOpenPdf(true)}
//               whileHover={reduceMotion ? undefined : { scale: 1.04 }}
//               whileTap={reduceMotion ? undefined : { scale: 0.96 }}
//               transition={{ type: "spring", stiffness: 400, damping: 17 }}
//               className={`${btnBase} w-full cursor-pointer border border-[#2a7fa3] bg-white text-black hover:text-white sm:w-auto`}
//             >
//               <span
//                 aria-hidden="true"
//                 className="absolute inset-0 bg-[#2a7fa3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
//               />
//               <Eye
//                 size={16}
//                 className="relative z-10 transition-transform duration-300 group-hover:scale-110"
//               />
//               <span className="relative z-10">View Resume</span>
//             </motion.button>

//             {/* Download */}
//             <motion.a
//               href="/resume.pdf"
//               download="Ahad Resume.pdf"
//               whileHover={reduceMotion ? undefined : { scale: 1.04 }}
//               whileTap={reduceMotion ? undefined : { scale: 0.96 }}
//               transition={{ type: "spring", stiffness: 400, damping: 17 }}
//               className={`${btnBase} w-full cursor-pointer bg-gradient-to-r from-[#1E5470] to-[#2a7fa3] shadow-lg shadow-[#2a7fa3]/20 transition-shadow hover:shadow-xl hover:shadow-[#2a7fa3]/40 sm:w-auto`}
//             >
//               <span
//                 aria-hidden="true"
//                 className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
//               />
//               <span className="relative z-10">Download</span>
//               <Download
//                 size={16}
//                 className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:scale-110"
//               />
//             </motion.a>
//           </motion.div>

//           {/* Social links */}
//           <motion.ul
//             variants={reduceMotion ? still : socialListVariants}
//             className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
//           >
//             <motion.li
//               variants={reduceMotion ? still : fadeIn}
//               aria-hidden="true"
//               className="mr-1 hidden font-mono text-xs text-slate-500 sm:block"
//             >
//               find me on
//             </motion.li>

//             {socials.map(({ label, href, Icon }) => (
//               <motion.li
//                 key={label}
//                 variants={reduceMotion ? still : socialItemVariants}
//               >
//                 <motion.a
//                   href={href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label={label}
//                   whileHover={reduceMotion ? undefined : { y: -4, scale: 1.1 }}
//                   whileTap={reduceMotion ? undefined : { scale: 0.92 }}
//                   transition={{ type: "spring", stiffness: 400, damping: 18 }}
//                   className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-[border-color,background-color,color,box-shadow] duration-300 hover:border-[#5bb8e0]/60 hover:bg-white/10 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(91,184,224,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5bb8e0]"
//                 >
//                   <Icon className="h-[18px] w-[18px]" />
//                 </motion.a>
//               </motion.li>
//             ))}
//           </motion.ul>
//         </div>

//         {/* ---------- Right: code card ---------- */}
//         <CodeCard reduceMotion={reduceMotion} active={inView && !openPdf} />
//       </motion.div>

//       {/* ===================================================
//           SCROLL CUE
//       =================================================== */}
//       <ScrollCue
//         active={inView && !openPdf}
//         reduceMotion={reduceMotion}
//         onClick={() =>
//           window.scrollTo({
//             top: sectionRef.current?.offsetHeight ?? 0,
//             behavior: reduceMotion ? "auto" : "smooth",
//           })
//         }
//       />

//       {/* ===================================================
//           PDF MODAL
//       =================================================== */}
//       <AnimatePresence>
//         {openPdf && (
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-label="Resume preview"
//             className="fixed inset-0 z-[999] flex cursor-auto items-center justify-center bg-black/80 px-2 py-4 backdrop-blur-sm sm:px-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             onClick={() => setOpenPdf(false)}
//           >
//             <motion.div
//               className="relative h-[92dvh] w-full overflow-hidden rounded-lg bg-white shadow-2xl sm:h-[90dvh] sm:max-w-4xl sm:rounded-xl"
//               initial={{ scale: 0.92, y: 40, opacity: 0 }}
//               animate={{
//                 scale: 1,
//                 y: 0,
//                 opacity: 1,
//                 transition: { type: "spring", stiffness: 260, damping: 26 },
//               }}
//               exit={{
//                 scale: 0.94,
//                 y: 24,
//                 opacity: 0,
//                 transition: { duration: 0.2, ease: "easeIn" },
//               }}
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Modal controls */}
//               <motion.div
//                 initial={{ opacity: 0, y: -8 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.25, duration: 0.3 }}
//                 className="absolute right-2 top-2 z-10 flex gap-2 sm:right-3 sm:top-3"
//               >
//                 {/* Open PDF */}
//                 <motion.a
//                   href="/resume.pdf"
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Open resume in a new tab"
//                   whileHover={reduceMotion ? undefined : { scale: 1.12 }}
//                   whileTap={reduceMotion ? undefined : { scale: 0.9 }}
//                   className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
//                 >
//                   <ExternalLink size={18} />
//                 </motion.a>

//                 {/* Close */}
//                 <motion.button
//                   type="button"
//                   onClick={() => setOpenPdf(false)}
//                   aria-label="Close resume preview"
//                   whileHover={
//                     reduceMotion ? undefined : { scale: 1.12, rotate: 90 }
//                   }
//                   whileTap={reduceMotion ? undefined : { scale: 0.9 }}
//                   className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
//                 >
//                   <X size={18} />
//                 </motion.button>
//               </motion.div>

//               {/* Loading spinner until the PDF has loaded */}
//               <AnimatePresence>
//                 {!pdfLoaded && (
//                   <motion.div
//                     key="pdf-loading"
//                     initial={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.25 }}
//                     className="absolute inset-0 z-[5] flex items-center justify-center bg-white"
//                   >
//                     <motion.span
//                       aria-hidden="true"
//                       animate={{ rotate: 360 }}
//                       transition={{
//                         repeat: Infinity,
//                         duration: 0.8,
//                         ease: "linear",
//                       }}
//                       className="h-8 w-8 rounded-full border-[3px] border-[#2a7fa3]/25 border-t-[#2a7fa3]"
//                     />
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* PDF */}
//               <iframe
//                 src="/Ahad-hossain-Resume.pdf"
//                 className="h-full w-full"
//                 title="Resume PDF"
//                 onLoad={() => setPdfLoaded(true)}
//               />
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };

// export default Hero;

import { useEffect, useRef, useState } from "react";
import type { FC, PointerEvent } from "react";
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  BadgeCheck,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { Typewriter } from "react-simple-typewriter";
import heroBg from "../../assets/hero.webp";

const EASE = [0.22, 1, 0.36, 1] as const;

/* =========================================================
   VARIANTS
   Only opacity + transform are animated (no blur, no filters),
   so the whole hero stays cheap to run.
========================================================= */

// Used when the visitor prefers reduced motion
const still: Variants = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Buttons: a plain, short fade (no slide)
const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// Heading lines slide up from behind a mask
const headingVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const lineVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.8, ease: EASE } },
};

const socialListVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const socialItemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 16 },
  },
};

// The card slides in from the right and settles with a spring
const cardVariants: Variants = {
  hidden: { opacity: 0, x: 48, scale: 0.97 },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 120, damping: 20, delay: 0.3 },
  },
};

/* =========================================================
   CODE CARD CONTENT
========================================================= */

type Token = { text: string; cls: string };

const KW = "text-[#7fd0ee]"; // keywords
const VAR = "text-[#5bb8e0]"; // variable names
const KEY = "text-slate-200"; // object keys
const STR = "text-emerald-300"; // strings
const BOOL = "text-amber-300"; // booleans
const PUN = "text-slate-500"; // punctuation

const codeLines: Token[][] = [
  [
    { text: "const ", cls: KW },
    { text: "ahad", cls: VAR },
    { text: " = {", cls: PUN },
  ],
  [
    { text: "  role", cls: KEY },
    { text: ": ", cls: PUN },
    { text: '"Frontend Developer"', cls: STR },
    { text: ",", cls: PUN },
  ],
  [
    { text: "  stack", cls: KEY },
    { text: ": [", cls: PUN },
    { text: '"React"', cls: STR },
    { text: ", ", cls: PUN },
    { text: '"Next.js"', cls: STR },
    { text: ", ", cls: PUN },
    { text: '"TypeScript"', cls: STR },
    { text: "],", cls: PUN },
  ],
  [
    { text: "  focus", cls: KEY },
    { text: ": ", cls: PUN },
    { text: '"Product Excellence"', cls: STR },
    { text: ",", cls: PUN },
  ],
  [
    { text: "  based", cls: KEY },
    { text: ": ", cls: PUN },
    { text: '"Bangladesh"', cls: STR },
    { text: ",", cls: PUN },
  ],
  [
    { text: "  openToWork", cls: KEY },
    { text: ": ", cls: PUN },
    { text: "true", cls: BOOL },
    { text: ",", cls: PUN },
  ],
  [{ text: "};", cls: PUN }],
];

/**
 * Every token gets a "start" position in one long character count, and every
 * line gets a start / end. A single number then drives the whole typing
 * animation: tokens show `progress - start` characters of themselves.
 * (One extra step per line makes a tiny pause between lines.)
 */
type TypedLineMeta = {
  start: number;
  end: number;
  tokens: (Token & { start: number })[];
};

let cursorPos = 0;

const typedLines: TypedLineMeta[] = codeLines.map((tokens) => {
  const start = cursorPos;

  const placed = tokens.map((token) => {
    const tokenStart = cursorPos;
    cursorPos += token.text.length;
    return { ...token, start: tokenStart };
  });

  const end = cursorPos;
  cursorPos += 1;

  return { start, end, tokens: placed };
});

const TOTAL_CHARS = cursorPos;

const SECONDS_PER_CHAR = 0.02;

const techChips = ["React", "Next.js", "TypeScript", "Tailwind"];

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Ahadhossan",
    Icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mdahadhossain/",
    Icon: FaLinkedin,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801322959861",
    Icon: FaWhatsapp,
  },
];

/* One token: shows only the part of itself that has been "typed" so far.
   The text lives in a motion value, so typing never re-renders React. */
const TypedToken: FC<{
  text: string;
  cls: string;
  start: number;
  progress: MotionValue<number>;
}> = ({ text, cls, start, progress }) => {
  const visible = useTransform(progress, (p) =>
    text.slice(0, Math.max(0, Math.min(text.length, Math.floor(p - start)))),
  );

  return <motion.span className={cls}>{visible}</motion.span>;
};

/* One line: line number, typed tokens, and the caret while this line is active */
const TypedLine: FC<{
  line: TypedLineMeta;
  index: number;
  isLast: boolean;
  progress: MotionValue<number>;
}> = ({ line, index, isLast, progress }) => {
  const caretOpacity = useTransform(progress, (p) => {
    const active = p >= line.start && p <= line.end;
    return active || (isLast && p > line.end) ? 1 : 0;
  });

  return (
    <div className="flex whitespace-pre">
      <span className="mr-4 w-4 shrink-0 select-none text-right text-slate-600">
        {index + 1}
      </span>

      <span>
        {line.tokens.map((token, j) => (
          <TypedToken
            key={j}
            text={token.text}
            cls={token.cls}
            start={token.start}
            progress={progress}
          />
        ))}

        <motion.span
          aria-hidden="true"
          style={{ opacity: caretOpacity }}
          className="ml-0.5 inline-block"
        >
          <span className="inline-block h-4 w-[7px] translate-y-[3px] bg-[#5bb8e0] motion-safe:animate-pulse" />
        </motion.span>
      </span>
    </div>
  );
};

/**
 * The code card. The code types itself, then a "terminal" result appears.
 * It also tilts a little toward the mouse (springs, mouse only).
 */
const CodeCard: FC<{ reduceMotion: boolean; active: boolean }> = ({
  reduceMotion,
  active,
}) => {
  // Mouse tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;

    const rect = e.currentTarget.getBoundingClientRect();

    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  // Typing progress: 0 → TOTAL_CHARS, in one motion value
  const progress = useMotionValue(reduceMotion ? TOTAL_CHARS : 0);
  const [done, setDone] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      progress.set(TOTAL_CHARS);
      setDone(true);
      return;
    }

    const controls = animate(progress, TOTAL_CHARS, {
      duration: TOTAL_CHARS * SECONDS_PER_CHAR,
      ease: "linear",
      delay: 1.1,
      onComplete: () => setDone(true),
    });

    return () => controls.stop();
  }, [reduceMotion, progress]);

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
      {/* Floating badges: gentle bobbing, only while the hero is on screen */}
      <motion.div
        aria-hidden="true"
        animate={!reduceMotion && active ? { y: [0, -8, 0] } : { y: 0 }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-2 -top-5 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg shadow-black/30 sm:flex"
      >
        <BadgeCheck size={14} className="text-emerald-400" />
        2+ years experience
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={!reduceMotion && active ? { y: [0, 8, 0] } : { y: 0 }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute -bottom-5 -left-3 z-20 hidden items-center gap-2 rounded-xl border border-white/10 bg-slate-900/90 px-3 py-2 text-xs font-medium text-slate-200 shadow-lg shadow-black/30 sm:flex"
      >
        <Code2 size={14} className="text-[#5bb8e0]" />
        Clean, scalable UI
      </motion.div>

      {/* The card itself */}
      <motion.div
        variants={reduceMotion ? still : cardVariants}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformPerspective: 1000 }
        }
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]/95 shadow-2xl shadow-black/50"
      >
        {/* Window bar */}
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

          <span className="ml-3 font-mono text-[11px] text-slate-400">
            ahad.ts
          </span>
        </div>

        {/* Code (decorative, so screen readers get one short description) */}
        <div
          role="img"
          aria-label="A small code snippet describing Ahad: a frontend developer based in Bangladesh, working with React, Next.js and TypeScript."
          className="px-4 py-5 font-mono text-[12px] leading-7 sm:px-5 sm:text-[13px]"
        >
          {typedLines.map((line, i) => (
            <TypedLine
              key={i}
              line={line}
              index={i}
              isLast={i === typedLines.length - 1}
              progress={progress}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

/* =========================================================
   SCROLL CUE
   A scroll-wheel capsule, a pulse ring and cascading chevrons.
   Loops only run while the hero is on screen.
========================================================= */

const ScrollCue: FC<{
  active: boolean;
  reduceMotion: boolean;
  onClick: () => void;
}> = ({ active, reduceMotion, onClick }) => {
  const run = active && !reduceMotion;

  return (
    <motion.button
      type="button"
      aria-label="Scroll down"
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.6, ease: EASE }}
      whileHover={reduceMotion ? undefined : { y: 3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 rounded-full px-3 py-2 text-white/50 transition-colors duration-300 hover:text-white sm:flex"
    >
      {/* Capsule with a moving wheel */}
      <span className="relative flex h-11 w-7 items-start justify-center rounded-full border border-white/25 p-1.5 transition-colors duration-300 group-hover:border-[#5bb8e0]/70 group-hover:bg-[#5bb8e0]/10">
        {/* Pulse ring that expands and fades */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            animate={
              run
                ? { scale: [1, 1.55], opacity: [0.5, 0] }
                : { scale: 1, opacity: 0 }
            }
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border border-[#5bb8e0]"
          />
        )}

        {/* Wheel: slides down, stretches, fades, then restarts */}
        <motion.span
          aria-hidden="true"
          animate={
            run
              ? { y: [0, 16], scaleY: [1, 1.7], opacity: [1, 0] }
              : { y: 0, scaleY: 1, opacity: 1 }
          }
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originY: 0 }}
          className="h-2 w-1 rounded-full bg-white/80 group-hover:bg-[#5bb8e0]"
        />
      </span>

      <span className="text-[9px] font-medium uppercase tracking-[0.22em] transition-[letter-spacing] duration-300 group-hover:tracking-[0.32em]">
        Scroll
      </span>

      {/* Three chevrons that light up one after another, top to bottom */}
      <span aria-hidden="true" className="-mt-1 flex flex-col items-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={
              run
                ? { opacity: [0.15, 1, 0.15], y: [0, 2, 0] }
                : { opacity: 0.4, y: 0 }
            }
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.18,
            }}
            className="-mt-2 first:mt-0"
          >
            <ChevronDown size={14} strokeWidth={1.8} />
          </motion.span>
        ))}
      </span>
    </motion.button>
  );
};

/* =========================================================
   HERO COMPONENT
========================================================= */

const Hero: FC = () => {
  const reduceMotion = Boolean(useReducedMotion());

  const [openPdf, setOpenPdf] = useState(false);
  const [pdfLoaded, setPdfLoaded] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);

  // Loops (floating badges, scroll cue) only run while the hero is on screen
  const inView = useInView(sectionRef, { margin: "100px" });

  /* PDF modal: Escape closes it, page scroll is locked while it is open */
  useEffect(() => {
    if (!openPdf) return;

    setPdfLoaded(false);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPdf(false);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openPdf]);

  const btnBase =
    "group relative inline-flex min-h-[48px] items-center justify-center " +
    "gap-2 overflow-hidden rounded-full px-6 py-3 " +
    "text-sm font-semibold transition-colors duration-300 " +
    "focus-visible:outline-none focus-visible:ring-2 " +
    "focus-visible:ring-[#2a7fa3] focus-visible:ring-offset-2 " +
    "focus-visible:ring-offset-black sm:px-7 sm:py-3.5";

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[760px] w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-24 text-white sm:px-6 lg:min-h-[100dvh] lg:px-10"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Background: all static, nothing here repaints or loops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/70 to-black/90" />

        {/* Two soft colour glows (plain gradients, no blur filter) */}
        <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full [background:radial-gradient(closest-side,rgba(42,127,163,0.28),transparent)]" />
        <div className="absolute -bottom-48 -right-32 h-[620px] w-[620px] rounded-full [background:radial-gradient(closest-side,rgba(30,84,112,0.4),transparent)]" />

        {/* Dot grid, faded toward the edges */}
        <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

        {/* Bottom fade into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      {/* ===================================================
          CONTENT: text on the left, code card on the right
      =================================================== */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10"
      >
        {/* ---------- Left ---------- */}
        <div className="text-center lg:text-left">
          {/* Small mono label */}
          <motion.p
            variants={reduceMotion ? still : fadeUp}
            className="mb-4 font-mono text-xs tracking-[0.2em] text-[#5bb8e0] sm:text-sm"
          >
            {"// portfolio"}
          </motion.p>

          {/* Greeting */}
          <motion.h1
            aria-label="Hello, I'm Ahad Hossain"
            variants={reduceMotion ? still : headingVariants}
            className="cursor-default text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            <span aria-hidden="true" className="block overflow-hidden pb-1.5">
              <motion.span
                variants={reduceMotion ? still : lineVariants}
                className="block"
              >
                Hello, I&apos;m{" "}
                <motion.span
                  // waves a few times, then stops
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: [0, 14, -8, 14, -4, 10, 0] }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: 2,
                    repeatDelay: 1.5,
                    ease: "easeInOut",
                    delay: 1.2,
                  }}
                  style={{ originX: 0.7, originY: 0.7 }}
                  className="inline-block"
                >
                  👋
                </motion.span>
              </motion.span>
            </span>

            <span aria-hidden="true" className="block overflow-hidden pb-2">
              <motion.span
                variants={reduceMotion ? still : lineVariants}
                className="block"
              >
                {/* One light sweep across the name, then it settles */}
                <motion.span
                  initial={
                    reduceMotion ? false : { backgroundPosition: "100% 50%" }
                  }
                  animate={{ backgroundPosition: "0% 50%" }}
                  transition={{ duration: 2.4, delay: 1, ease: EASE }}
                  className="inline-block bg-gradient-to-r from-[#7fd0ee] via-[#2a7fa3] to-[#5bb8e0] bg-[length:200%_100%] bg-clip-text text-transparent"
                >
                  Ahad Hossain
                </motion.span>
              </motion.span>
            </span>
          </motion.h1>

          {/* Typewriter role */}
          <motion.p
            variants={reduceMotion ? still : fadeUp}
            className="mt-5 min-h-[2rem] cursor-default font-mono text-base text-gray-100 sm:text-lg"
          >
            <span className="text-[#5bb8e0]">&gt;</span>{" "}
            <span className="font-semibold">
              <Typewriter
                words={[
                  "Web Developer",
                  "UI Designer",
                  "Product Excellence Engineer",
                ]}
                loop
                cursor
                cursorStyle="▋"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1500}
              />
            </span>
          </motion.p>

          {/* Description */}
          <motion.p
            variants={reduceMotion ? still : fadeUp}
            className="mx-auto mt-5 max-w-md cursor-default text-sm leading-relaxed text-gray-400 sm:text-base lg:mx-0"
          >
            I build modern, scalable and beautiful web applications with clean
            UI, smooth UX, and performance-focused architectures.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={reduceMotion ? still : fadeIn}
            className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 lg:justify-start"
          >
            {/* View Resume */}
            <motion.button
              type="button"
              onClick={() => setOpenPdf(true)}
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className={`${btnBase} w-full cursor-pointer border border-[#2a7fa3] bg-white text-black hover:text-white sm:w-auto`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#2a7fa3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <Eye
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:scale-110"
              />
              <span className="relative z-10">View Resume</span>
            </motion.button>

            {/* Download */}
            <motion.a
              href="/resume.pdf"
              download="Ahad Resume.pdf"
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className={`${btnBase} w-full cursor-pointer bg-gradient-to-r from-[#1E5470] to-[#2a7fa3] shadow-lg shadow-[#2a7fa3]/20 transition-shadow hover:shadow-xl hover:shadow-[#2a7fa3]/40 sm:w-auto`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
              />
              <span className="relative z-10">Download</span>
              <Download
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:scale-110"
              />
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.ul
            variants={reduceMotion ? still : socialListVariants}
            className="mt-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <motion.li
              variants={reduceMotion ? still : fadeIn}
              aria-hidden="true"
              className="mr-1 hidden font-mono text-xs text-slate-500 sm:block"
            >
              find me on
            </motion.li>

            {socials.map(({ label, href, Icon }) => (
              <motion.li
                key={label}
                variants={reduceMotion ? still : socialItemVariants}
              >
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={reduceMotion ? undefined : { y: -4, scale: 1.1 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition-[border-color,background-color,color,box-shadow] duration-300 hover:border-[#5bb8e0]/60 hover:bg-white/10 hover:text-white hover:shadow-[0_0_20px_-4px_rgba(91,184,224,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5bb8e0]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </motion.a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ---------- Right: code card ---------- */}
        <CodeCard reduceMotion={reduceMotion} active={inView && !openPdf} />
      </motion.div>

      {/* ===================================================
          SCROLL CUE
      =================================================== */}
      <ScrollCue
        active={inView && !openPdf}
        reduceMotion={reduceMotion}
        onClick={() =>
          window.scrollTo({
            top: sectionRef.current?.offsetHeight ?? 0,
            behavior: reduceMotion ? "auto" : "smooth",
          })
        }
      />

      {/* ===================================================
          PDF MODAL
      =================================================== */}
      <AnimatePresence>
        {openPdf && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Resume preview"
            className="fixed inset-0 z-[999] flex cursor-auto items-center justify-center bg-black/80 px-2 py-4 backdrop-blur-sm sm:px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpenPdf(false)}
          >
            <motion.div
              className="relative h-[92dvh] w-full overflow-hidden rounded-lg bg-white shadow-2xl sm:h-[90dvh] sm:max-w-4xl sm:rounded-xl"
              initial={{ scale: 0.92, y: 40, opacity: 0 }}
              animate={{
                scale: 1,
                y: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 260, damping: 26 },
              }}
              exit={{
                scale: 0.94,
                y: 24,
                opacity: 0,
                transition: { duration: 0.2, ease: "easeIn" },
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal controls */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
                className="absolute right-2 top-2 z-10 flex gap-2 sm:right-3 sm:top-3"
              >
                {/* Open PDF */}
                <motion.a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open resume in a new tab"
                  whileHover={reduceMotion ? undefined : { scale: 1.12 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                  className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
                >
                  <ExternalLink size={18} />
                </motion.a>

                {/* Close */}
                <motion.button
                  type="button"
                  onClick={() => setOpenPdf(false)}
                  aria-label="Close resume preview"
                  whileHover={
                    reduceMotion ? undefined : { scale: 1.12, rotate: 90 }
                  }
                  whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                  className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
                >
                  <X size={18} />
                </motion.button>
              </motion.div>

              {/* Loading spinner until the PDF has loaded */}
              <AnimatePresence>
                {!pdfLoaded && (
                  <motion.div
                    key="pdf-loading"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 z-[5] flex items-center justify-center bg-white"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: 360 }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        ease: "linear",
                      }}
                      className="h-8 w-8 rounded-full border-[3px] border-[#2a7fa3]/25 border-t-[#2a7fa3]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* PDF */}
              <iframe
                src="/Ahad-hossain-Resume.pdf"
                className="h-full w-full"
                title="Resume PDF"
                onLoad={() => setPdfLoaded(true)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
