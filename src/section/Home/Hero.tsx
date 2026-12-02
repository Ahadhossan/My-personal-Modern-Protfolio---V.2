// // import { useEffect, useRef, useState } from "react";
// // import type { FC, MouseEvent } from "react";
// // import {
// //   motion,
// //   AnimatePresence,
// //   useInView,
// //   useMotionValue,
// //   useReducedMotion,
// //   useSpring,
// //   useTransform,
// //   type MotionValue,
// //   type Variants,
// // } from "framer-motion";
// // import {
// //   Download,
// //   Eye,
// //   X,
// //   ExternalLink,
// //   Code2,
// //   Terminal,
// //   Braces,
// //   GitBranch,
// //   Database,
// //   FileCode,
// //   Cpu,
// //   ChevronDown,
// //   type LucideIcon,
// // } from "lucide-react";
// // import { Typewriter } from "react-simple-typewriter";
// // import heroBg from "../../assets/hero.webp";

// // const EASE = [0.22, 1, 0.36, 1] as const;

// // /* =========================================================
// //    CONTENT ANIMATION
// // ========================================================= */

// // const container: Variants = {
// //   hidden: {},
// //   show: {
// //     transition: {
// //       staggerChildren: 0.12,
// //       delayChildren: 0.1,
// //     },
// //   },
// // };

// // const item: Variants = {
// //   hidden: {
// //     opacity: 0,
// //     y: 24,
// //   },
// //   show: {
// //     opacity: 1,
// //     y: 0,
// //     transition: {
// //       duration: 0.7,
// //       ease: EASE,
// //     },
// //   },
// // };

// // // The terminal "boots up": small scale-in
// // const popItem: Variants = {
// //   hidden: { opacity: 0, y: 24, scale: 0.94 },
// //   show: {
// //     opacity: 1,
// //     y: 0,
// //     scale: 1,
// //     transition: { type: "spring", stiffness: 160, damping: 20 },
// //   },
// // };

// // // Buttons: a plain, short fade (no slide, no blur)
// // const fadeIn: Variants = {
// //   hidden: { opacity: 0 },
// //   show: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
// // };

// // // Heading words slide up from behind a mask
// // const headingVariants: Variants = {
// //   hidden: {},
// //   show: { transition: { staggerChildren: 0.1 } },
// // };

// // const wordVariants: Variants = {
// //   hidden: { y: "110%" },
// //   show: { y: "0%", transition: { duration: 0.75, ease: EASE } },
// // };

// // // Used when the visitor prefers reduced motion
// // const still: Variants = {
// //   hidden: { opacity: 1 },
// //   show: { opacity: 1 },
// // };

// // /* =========================================================
// //    FLOATING CODE ICONS
// // ========================================================= */

// // type FloatItem = {
// //   icon?: LucideIcon;
// //   glyph?: string;
// //   pos: string;
// //   depth: number;
// //   delay: string;
// //   size?: number;
// //   hideOnMobile?: boolean;
// // };

// // const floaters: FloatItem[] = [
// //   {
// //     icon: Code2,
// //     pos: "top-[14%] left-[8%]",
// //     depth: 28,
// //     delay: "0s",
// //     size: 30,
// //   },
// //   {
// //     glyph: "</>",
// //     pos: "top-[24%] right-[10%]",
// //     depth: 22,
// //     delay: "-2s",
// //   },
// //   {
// //     icon: Terminal,
// //     pos: "bottom-[24%] left-[6%]",
// //     depth: 34,
// //     delay: "-4s",
// //     size: 28,
// //   },
// //   {
// //     icon: Braces,
// //     pos: "bottom-[16%] right-[12%]",
// //     depth: 26,
// //     delay: "-1s",
// //     size: 30,
// //   },
// //   {
// //     icon: GitBranch,
// //     pos: "top-[56%] right-[4%]",
// //     depth: 38,
// //     delay: "-3s",
// //     size: 24,
// //     hideOnMobile: true,
// //   },
// //   {
// //     icon: Database,
// //     pos: "top-[8%] left-[38%]",
// //     depth: 18,
// //     delay: "-5s",
// //     size: 22,
// //     hideOnMobile: true,
// //   },
// //   {
// //     icon: FileCode,
// //     pos: "bottom-[8%] left-[34%]",
// //     depth: 20,
// //     delay: "-2.5s",
// //     size: 24,
// //     hideOnMobile: true,
// //   },
// //   {
// //     glyph: "{ }",
// //     pos: "top-[44%] left-[3%]",
// //     depth: 30,
// //     delay: "-6s",
// //     hideOnMobile: true,
// //   },
// //   {
// //     glyph: "=>",
// //     pos: "bottom-[38%] right-[24%]",
// //     depth: 24,
// //     delay: "-3.5s",
// //     hideOnMobile: true,
// //   },
// //   {
// //     icon: Cpu,
// //     pos: "top-[10%] right-[30%]",
// //     depth: 16,
// //     delay: "-1.5s",
// //     size: 22,
// //     hideOnMobile: true,
// //   },
// // ];

// // /**
// //  * One floating icon: pops in, drifts with the mouse (spring-smoothed,
// //  * deeper icons move more), and keeps bobbing with the CSS float animation.
// //  */
// // const FloatingIcon: FC<{
// //   f: FloatItem;
// //   index: number;
// //   px: MotionValue<number>;
// //   py: MotionValue<number>;
// //   reduceMotion: boolean;
// // }> = ({ f, index, px, py, reduceMotion }) => {
// //   const Icon = f.icon;

// //   const x = useTransform(px, (v) => v * f.depth);
// //   const y = useTransform(py, (v) => v * f.depth);

// //   return (
// //     <motion.div
// //       initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
// //       animate={{ opacity: 1, scale: 1 }}
// //       transition={{
// //         type: "spring",
// //         stiffness: 180,
// //         damping: 14,
// //         delay: 0.6 + index * 0.08,
// //       }}
// //       style={reduceMotion ? undefined : { x, y }}
// //       className={`absolute ${f.pos} ${f.hideOnMobile ? "hidden md:block" : ""}`}
// //     >
// //       <div
// //         className="animate-float motion-reduce:animate-none text-[#2a7fa3]/70"
// //         style={{ animationDelay: f.delay }}
// //       >
// //         {Icon ? (
// //           <Icon size={f.size ?? 26} strokeWidth={1.5} />
// //         ) : (
// //           <span className="font-mono text-xl font-semibold text-white/40">
// //             {f.glyph}
// //           </span>
// //         )}
// //       </div>
// //     </motion.div>
// //   );
// // };

// // /**
// //  * Soft glow that follows the cursor.
// //  * It is a small pre-drawn gradient that is MOVED with a transform, so the
// //  * browser never has to repaint a full-screen gradient on every mouse move.
// //  */
// // const CursorSpotlight: FC<{
// //   x: MotionValue<number>;
// //   y: MotionValue<number>;
// //   opacity: MotionValue<number>;
// // }> = ({ x, y, opacity }) => {
// //   const left = useTransform(x, (v) => v - 280);
// //   const top = useTransform(y, (v) => v - 280);

// //   return (
// //     <motion.div
// //       style={{ x: left, y: top, opacity }}
// //       className="absolute left-0 top-0 h-[560px] w-[560px] rounded-full will-change-transform [background:radial-gradient(closest-side,rgba(42,127,163,0.22),transparent)]"
// //     />
// //   );
// // };

// // /**
// //  * Grid that lights up around the cursor.
// //  * A fixed circular window moves with the cursor, and the bright grid inside it
// //  * moves the opposite way, so the grid lines stay still on the page while only
// //  * the window travels. Both are transforms, so there is no repaint.
// //  */
// // const CursorGrid: FC<{
// //   x: MotionValue<number>;
// //   y: MotionValue<number>;
// //   opacity: MotionValue<number>;
// // }> = ({ x, y, opacity }) => {
// //   const winX = useTransform(x, (v) => v - 180);
// //   const winY = useTransform(y, (v) => v - 180);
// //   const gridX = useTransform(x, (v) => 180 - v);
// //   const gridY = useTransform(y, (v) => 180 - v);

// //   return (
// //     <motion.div
// //       style={{ x: winX, y: winY, opacity }}
// //       className="absolute left-0 top-0 h-[360px] w-[360px] overflow-hidden will-change-transform [mask-image:radial-gradient(closest-side,black,transparent)] [-webkit-mask-image:radial-gradient(closest-side,black,transparent)]"
// //     >
// //       <motion.div
// //         style={{ x: gridX, y: gridY }}
// //         className="absolute left-0 top-0 h-[1400px] w-[2600px] [background-image:linear-gradient(rgba(42,127,163,0.55)_1px,transparent_1px),linear-gradient(90deg,rgba(42,127,163,0.55)_1px,transparent_1px)] [background-size:48px_48px]"
// //       />
// //     </motion.div>
// //   );
// // };

// // /* =========================================================
// //    ANIMATED BACKGROUND
// // ========================================================= */

// // const AnimatedBackground: FC<{
// //   px: MotionValue<number>;
// //   py: MotionValue<number>;
// //   cursorX: MotionValue<number>;
// //   cursorY: MotionValue<number>;
// //   cursorOpacity: MotionValue<number>;
// //   reduceMotion: boolean;
// // }> = ({ px, py, cursorX, cursorY, cursorOpacity, reduceMotion }) => (
// //   <div
// //     aria-hidden="true"
// //     className="pointer-events-none absolute inset-0 overflow-hidden"
// //   >
// //     {/* Dark overlay */}
// //     <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/60 to-black/90" />

// //     {/* Background grid */}
// //     <div className="absolute inset-0 opacity-[0.07] animate-grid-drift motion-reduce:animate-none [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

// //     {/* Cursor reactive grid */}
// //     {!reduceMotion && (
// //       <CursorGrid x={cursorX} y={cursorY} opacity={cursorOpacity} />
// //     )}

// //     {/* Aurora blob 1 */}
// //     <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2a7fa3]/30 blur-3xl animate-blob motion-reduce:animate-none sm:h-96 sm:w-96" />

// //     {/* Aurora blob 2 */}
// //     <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-[#1E5470]/40 blur-3xl animate-blob motion-reduce:animate-none [animation-delay:-5s] sm:h-[28rem] sm:w-[26rem]" />

// //     {/* Aurora blob 3 */}
// //     <div className="absolute top-1/3 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl animate-blob motion-reduce:animate-none [animation-delay:-9s] sm:h-72 sm:w-72" />

// //     {/* Cursor spotlight */}
// //     {!reduceMotion && (
// //       <CursorSpotlight x={cursorX} y={cursorY} opacity={cursorOpacity} />
// //     )}

// //     {/* Light beam */}
// //     <div className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent animate-beam motion-reduce:animate-none" />

// //     {/* Floating icons */}
// //     {floaters.map((f, i) => (
// //       <FloatingIcon
// //         key={i}
// //         f={f}
// //         index={i}
// //         px={px}
// //         py={py}
// //         reduceMotion={reduceMotion}
// //       />
// //     ))}

// //     {/* Bottom fade */}
// //     <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
// //   </div>
// // );

// // /* =========================================================
// //    HERO COMPONENT
// // ========================================================= */
// // const HEADING_WORDS = ["Hello,", "I'm"];

// // const Hero: FC = () => {
// //   const reduceMotion = Boolean(useReducedMotion());

// //   const [openPdf, setOpenPdf] = useState(false);
// //   const [pdfLoaded, setPdfLoaded] = useState(false);

// //   const sectionRef = useRef<HTMLElement>(null);

// //   // Is the hero on screen? Looping background animations pause when it is not.
// //   const inView = useInView(sectionRef, { margin: "100px" });

// //   /* =======================================================
// //      POINTER MOTION VALUES
// //      - mx / my  : pointer position inside the hero (px)
// //      - mo       : 1 while the custom cursor should show, 0 otherwise
// //      - pxRaw / pyRaw : pointer position as -1..1 (for parallax)
// //      Spring versions give the ring and the icons their smooth lag.
// //   ======================================================= */
// //   const mx = useMotionValue(0);
// //   const my = useMotionValue(0);
// //   const mo = useMotionValue(0);
// //   const pxRaw = useMotionValue(0);
// //   const pyRaw = useMotionValue(0);

// //   const ringX = useSpring(mx, { stiffness: 260, damping: 26, mass: 0.5 });
// //   const ringY = useSpring(my, { stiffness: 260, damping: 26, mass: 0.5 });
// //   const cursorOpacity = useSpring(mo, { stiffness: 300, damping: 30 });
// //   const px = useSpring(pxRaw, { stiffness: 90, damping: 20, mass: 0.8 });
// //   const py = useSpring(pyRaw, { stiffness: 90, damping: 20, mass: 0.8 });

// //   /* =======================================================
// //      MOUSE TRACKING
// //      Events are collapsed to one update per animation frame, and the
// //      section's size/position is read once per frame (not per event).
// //   ======================================================= */
// //   const frame = useRef<number | null>(null);
// //   const lastPointer = useRef<{
// //     x: number;
// //     y: number;
// //     clickable: boolean;
// //   } | null>(null);

// //   const flushPointer = () => {
// //     frame.current = null;

// //     const el = sectionRef.current;
// //     const pointer = lastPointer.current;

// //     if (!el || !pointer) return;

// //     const rect = el.getBoundingClientRect();

// //     const x = pointer.x - rect.left;
// //     const y = pointer.y - rect.top;

// //     mx.set(x);
// //     my.set(y);
// //     mo.set(pointer.clickable ? 0 : 1);
// //     pxRaw.set((x / rect.width - 0.5) * 2);
// //     pyRaw.set((y / rect.height - 0.5) * 2);
// //   };

// //   const handleEnter = (e: MouseEvent<HTMLElement>) => {
// //     const el = sectionRef.current;

// //     if (!el || reduceMotion) return;

// //     // Start the ring right under the pointer instead of flying in from (0, 0)
// //     const rect = el.getBoundingClientRect();
// //     const x = e.clientX - rect.left;
// //     const y = e.clientY - rect.top;

// //     mx.set(x);
// //     my.set(y);

// //     // `jump` skips the spring (available in newer framer-motion versions)
// //     (ringX as unknown as { jump?: (v: number) => void }).jump?.(x);
// //     (ringY as unknown as { jump?: (v: number) => void }).jump?.(y);
// //   };

// //   const handleMove = (e: MouseEvent<HTMLElement>) => {
// //     if (reduceMotion) return;

// //     // Buttons, links and the scroll cue: the custom cursor fades out
// //     const clickable = Boolean(
// //       (e.target as HTMLElement).closest("button, a, [role='button']"),
// //     );

// //     lastPointer.current = { x: e.clientX, y: e.clientY, clickable };

// //     if (frame.current === null) {
// //       frame.current = requestAnimationFrame(flushPointer);
// //     }
// //   };

// //   const handleLeave = () => {
// //     if (frame.current !== null) {
// //       cancelAnimationFrame(frame.current);
// //       frame.current = null;
// //     }

// //     mo.set(0);
// //     pxRaw.set(0);
// //     pyRaw.set(0);
// //   };

// //   useEffect(
// //     () => () => {
// //       if (frame.current !== null) cancelAnimationFrame(frame.current);
// //     },
// //     [],
// //   );

// //   /* =======================================================
// //      PDF MODAL
// //   ======================================================= */

// //   useEffect(() => {
// //     if (!openPdf) return;

// //     setPdfLoaded(false);

// //     const onKey = (e: KeyboardEvent) => {
// //       if (e.key === "Escape") {
// //         setOpenPdf(false);
// //       }
// //     };

// //     const previousOverflow = document.body.style.overflow;

// //     document.body.style.overflow = "hidden";

// //     window.addEventListener("keydown", onKey);

// //     return () => {
// //       window.removeEventListener("keydown", onKey);
// //       document.body.style.overflow = previousOverflow;
// //     };
// //   }, [openPdf]);

// //   /* =======================================================
// //      BUTTON BASE STYLE
// //   ======================================================= */

// //   const btnBase =
// //     "group relative inline-flex min-h-[48px] items-center justify-center " +
// //     "gap-2 overflow-hidden rounded-full px-6 py-3 " +
// //     "text-sm font-semibold transition-colors duration-300 " +
// //     "focus-visible:outline-none focus-visible:ring-2 " +
// //     "focus-visible:ring-[#2a7fa3] focus-visible:ring-offset-2 " +
// //     "focus-visible:ring-offset-black sm:px-7 sm:py-3.5";

// //   const itemV = reduceMotion ? still : item;

// //   return (
// //     <section
// //       ref={sectionRef}
// //       onMouseEnter={handleEnter}
// //       onMouseMove={handleMove}
// //       onMouseLeave={handleLeave}
// //       className={`relative flex min-h-[720px] w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat px-4 py-20 text-white sm:min-h-[820px] sm:px-6 sm:py-24 lg:min-h-[110dvh] lg:px-10 lg:py-16
// //       ${openPdf ? "" : "cursor-none"}
// //       `}
// //       // Looping animations pause while the hero is off-screen or the PDF is open
// //       data-offscreen={inView && !openPdf ? "false" : "true"}
// //       style={{ backgroundImage: `url(${heroBg})` }}
// //     >
// //       <style>{`
// //         [data-offscreen="true"] .animate-blob,
// //         [data-offscreen="true"] .animate-grid-drift,
// //         [data-offscreen="true"] .animate-beam,
// //         [data-offscreen="true"] .animate-float {
// //           animation-play-state: paused !important;
// //         }
// //       `}</style>

// //       <AnimatedBackground
// //         px={px}
// //         py={py}
// //         cursorX={ringX}
// //         cursorY={ringY}
// //         cursorOpacity={cursorOpacity}
// //         reduceMotion={reduceMotion}
// //       />

// //       {/* ===================================================
// //           CUSTOM CURSOR

// //           The ring follows with a spring (it lags a little),
// //           the dot sits exactly on the pointer.
// //           Both fade out over buttons / links / outside the hero.
// //       =================================================== */}
// //       {!openPdf && !reduceMotion && (
// //         <>
// //           {/* Outer ring */}
// //           <motion.div
// //             aria-hidden="true"
// //             style={{ x: ringX, y: ringY, opacity: cursorOpacity }}
// //             className="pointer-events-none absolute left-0 top-0 z-[100] -ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-[#2a7fa3] bg-[#2a7fa3]/10 [@media(pointer:coarse)]:hidden"
// //           />

// //           {/* Center dot */}
// //           <motion.div
// //             aria-hidden="true"
// //             style={{ x: mx, y: my, opacity: cursorOpacity }}
// //             className="pointer-events-none absolute left-0 top-0 z-[101] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white [@media(pointer:coarse)]:hidden"
// //           />
// //         </>
// //       )}

// //       {/* ===================================================
// //           MAIN CONTENT
// //       =================================================== */}
// //       <motion.div
// //         className="relative z-10 flex w-full max-w-5xl cursor-auto flex-col items-center text-center"
// //         variants={container}
// //         initial="hidden"
// //         animate="show"
// //       >
// //         {/* Status */}
// //         {/* <motion.span
// //           variants={itemV}
// //           className="mb-5 inline-flex max-w-full cursor-default items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-center text-[11px] text-gray-300 sm:mb-6 sm:px-4 sm:text-sm"
// //         >
// //           <span className="relative flex h-2 w-2 shrink-0">
// //             <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
// //             <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
// //           </span>
// //           Available for new opportunities
// //         </motion.span> */}

// //         {/* Greeting: words slide up, "Ahad" shimmers, the hand waves */}
// //         <motion.h1
// //           aria-label="Hello, I'm Ahad"
// //           variants={reduceMotion ? still : headingVariants}
// //           className="cursor-default text-3xl font-bold leading-tight tracking-tight xs:text-4xl sm:text-5xl md:text-6xl"
// //         >
// //           {HEADING_WORDS.map((word) => (
// //             <span
// //               key={word}
// //               aria-hidden="true"
// //               className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom"
// //             >
// //               <motion.span
// //                 variants={reduceMotion ? still : wordVariants}
// //                 className="inline-block"
// //               >
// //                 {word}
// //               </motion.span>
// //             </span>
// //           ))}

// //           <span
// //             aria-hidden="true"
// //             className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom"
// //           >
// //             <motion.span
// //               variants={reduceMotion ? still : wordVariants}
// //               className="inline-block"
// //             >
// //               <motion.span
// //                 animate={
// //                   reduceMotion
// //                     ? undefined
// //                     : { backgroundPosition: ["0% 50%", "200% 50%"] }
// //                 }
// //                 transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
// //                 className="inline-block bg-gradient-to-r from-[#2a7fa3] via-[#7fd0ee] to-[#2a7fa3] bg-[length:200%_100%] bg-clip-text text-transparent"
// //               >
// //                 Ahad
// //               </motion.span>
// //             </motion.span>
// //           </span>

// //           <span aria-hidden="true" className="inline-block overflow-visible pb-1 align-bottom">
// //             <motion.span
// //               variants={reduceMotion ? still : wordVariants}
// //               className="inline-block"
// //             >
// //               <motion.span
// //                 animate={
// //                   reduceMotion
// //                     ? undefined
// //                     : { rotate: [0, 14, -8, 14, -4, 10, 0] }
// //                 }
// //                 transition={{
// //                   duration: 1.8,
// //                   repeat: Infinity,
// //                   repeatDelay: 2.2,
// //                   ease: "easeInOut",
// //                   delay: 1.2,
// //                 }}
// //                 style={{ originX: 0.7, originY: 0.7 }}
// //                 className="inline-block"
// //               >
// //                 👋
// //               </motion.span>
// //             </motion.span>
// //           </span>
// //         </motion.h1>

// //         {/* Terminal */}
// //         <motion.div
// //           variants={reduceMotion ? still : popItem}
// //           className="mt-6 w-full max-w-md cursor-default overflow-hidden rounded-xl border border-white/10 bg-black/60 text-left shadow-xl shadow-black/30 sm:mt-7"
// //         >
// //           {/* Terminal header */}
// //           <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/5 px-3 py-2">
// //             <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
// //             <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
// //             <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />

// //             <span className="ml-2 font-mono text-[10px] text-gray-400 sm:text-[11px]">
// //               ~/portfolio
// //             </span>
// //           </div>

// //           {/* Terminal body */}
// //           <div className="px-3 py-3 font-mono text-xs sm:px-4 sm:py-3 sm:text-base">
// //             <p className="text-gray-500">
// //               <span className="text-[#2a7fa3]">$</span> whoami
// //             </p>

// //             <p className="mt-1 min-h-[1.75rem] overflow-hidden whitespace-nowrap text-gray-100 ">
// //               <span className="text-[#2a7fa3]">&gt;</span>{" "}
// //               <span className="font-semibold">
// //                 <Typewriter
// //                   words={[
// //                     "Web Developer",
// //                     "UI Designer",
// //                     "Product Excellence Engineer",
// //                   ]}
// //                   loop
// //                   cursor
// //                   cursorStyle="▋"
// //                   typeSpeed={80}
// //                   deleteSpeed={50}
// //                   delaySpeed={1500}
// //                 />
// //               </span>
// //             </p>
// //           </div>
// //         </motion.div>

// //         {/* Description */}
// //         <motion.p
// //           variants={itemV}
// //           className="mt-5 max-w-md cursor-default px-2 text-sm leading-relaxed text-gray-400 sm:mt-6 sm:px-0 sm:text-base"
// //         >
// //           I build modern, scalable and beautiful web applications with clean UI,
// //           smooth UX, and performance-focused architectures.
// //         </motion.p>

// //         {/* =================================================
// //             BUTTONS (pulled toward the cursor, then spring back)
// //         ================================================= */}
// //         <motion.div
// //           variants={reduceMotion ? still : fadeIn}
// //           className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
// //         >
// //           {/* View Resume */}
// //           <div className="w-full sm:w-auto">
// //             <motion.button
// //               type="button"
// //               onClick={() => setOpenPdf(true)}
// //               whileHover={reduceMotion ? undefined : { scale: 1.04 }}
// //               whileTap={reduceMotion ? undefined : { scale: 0.96 }}
// //               transition={{ type: "spring", stiffness: 400, damping: 17 }}
// //               className={`${btnBase} w-full cursor-pointer border border-[#2a7fa3] bg-white text-black hover:text-white sm:w-auto`}
// //             >
// //               <span
// //                 aria-hidden="true"
// //                 className="absolute inset-0 bg-[#2a7fa3] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
// //               />
// //               <Eye
// //                 size={16}
// //                 className="relative z-10 transition-transform duration-300 group-hover:scale-110"
// //               />
// //               <span className="relative z-10">View Resume</span>
// //             </motion.button>
// //           </div>

// //           {/* Download */}
// //           <div className="w-full sm:w-auto">
// //             <motion.a
// //               href="/resume.pdf"
// //               download="Ahad Resume.pdf"
// //               whileHover={reduceMotion ? undefined : { scale: 1.04 }}
// //               whileTap={reduceMotion ? undefined : { scale: 0.96 }}
// //               transition={{ type: "spring", stiffness: 400, damping: 17 }}
// //               className={`${btnBase} w-full cursor-pointer bg-gradient-to-r from-[#1E5470] to-[#2a7fa3] shadow-lg shadow-[#2a7fa3]/20 transition-shadow hover:shadow-xl hover:shadow-[#2a7fa3]/40 sm:w-auto`}
// //             >
// //               <span
// //                 aria-hidden="true"
// //                 className="absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full motion-reduce:hidden"
// //               />
// //               <span className="relative z-10">Download</span>
// //               <Download
// //                 size={16}
// //                 className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:scale-110"
// //               />
// //             </motion.a>
// //           </div>
// //         </motion.div>
// //       </motion.div>

// //       {/* ===================================================
// //           SCROLL CUE
// //       =================================================== */}
// //       <div className="mt-10">
// //         <motion.button
// //           type="button"
// //           aria-label="Scroll down"
// //           onClick={() => {
// //             window.scrollTo({
// //               top: sectionRef.current?.offsetHeight ?? 0,
// //               behavior: reduceMotion ? "auto" : "smooth",
// //             });
// //           }}
// //           initial={{
// //             opacity: 0,
// //             y: 8,
// //           }}
// //           animate={{
// //             opacity: 1,
// //             y: 0,
// //           }}
// //           transition={{
// //             delay: 1.4,
// //             duration: 0.6,
// //           }}
// //           className="group absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-2 rounded-full px-3 py-2 text-white/50 transition-colors duration-300 hover:text-white sm:bottom-6"
// //         >
// //           {/* Mouse / Scroll Capsule */}
// //           <span className="relative flex h-10 w-6 items-start justify-center rounded-full border border-white/25 bg-white/[0.03] p-1 transition-all duration-300 group-hover:border-[#2a7fa3]/70 group-hover:bg-[#2a7fa3]/10 group-hover:shadow-[0_0_20px_rgba(42,127,163,0.2)]">
// //             {/* Animated wheel */}
// //             <motion.span
// //               className="h-2 w-1 rounded-full bg-white/70 group-hover:bg-[#2a7fa3]"
// //               animate={
// //                 reduceMotion
// //                   ? undefined
// //                   : {
// //                       y: [0, 10, 0],
// //                       opacity: [0.4, 1, 0.4],
// //                     }
// //               }
// //               transition={{
// //                 duration: 1.6,
// //                 repeat: Infinity,
// //                 ease: "easeInOut",
// //               }}
// //             />
// //           </span>

// //           {/* Label */}
// //           <span className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-white/40 transition-colors duration-300 group-hover:text-white/70 sm:block ">
// //             Scroll
// //           </span>

// //           {/* Small arrow */}
// //           <motion.span
// //             animate={reduceMotion ? undefined : { y: [0, 3, 0] }}
// //             transition={{
// //               duration: 1.4,
// //               repeat: Infinity,
// //               ease: "easeInOut",
// //             }}
// //             className="-mt-1 text-white/40 transition-colors duration-300 group-hover:text-[#2a7fa3]"
// //           >
// //             <ChevronDown size={13} strokeWidth={1.8} />
// //           </motion.span>
// //         </motion.button>
// //       </div>

// //       {/* ===================================================
// //           PDF MODAL
// //       =================================================== */}
// //       <AnimatePresence>
// //         {openPdf && (
// //           <motion.div
// //             role="dialog"
// //             aria-modal="true"
// //             aria-label="Resume preview"
// //             className="fixed inset-0 z-[999] flex cursor-auto items-center justify-center bg-black/80 px-2 py-4 backdrop-blur-sm sm:px-4"
// //             initial={{
// //               opacity: 0,
// //             }}
// //             animate={{
// //               opacity: 1,
// //             }}
// //             exit={{
// //               opacity: 0,
// //             }}
// //             transition={{ duration: 0.25 }}
// //             onClick={() => setOpenPdf(false)}
// //           >
// //             <motion.div
// //               className="relative h-[92dvh] w-full overflow-hidden rounded-lg bg-white shadow-2xl sm:h-[90dvh] sm:max-w-4xl sm:rounded-xl"
// //               initial={{
// //                 scale: 0.92,
// //                 y: 40,
// //                 opacity: 0,
// //               }}
// //               animate={{
// //                 scale: 1,
// //                 y: 0,
// //                 opacity: 1,
// //                 transition: { type: "spring", stiffness: 260, damping: 26 },
// //               }}
// //               exit={{
// //                 scale: 0.94,
// //                 y: 24,
// //                 opacity: 0,
// //                 transition: { duration: 0.2, ease: "easeIn" },
// //               }}
// //               onClick={(e) => e.stopPropagation()}
// //             >
// //               {/* Modal controls */}
// //               <motion.div
// //                 initial={{ opacity: 0, y: -8 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 transition={{ delay: 0.25, duration: 0.3 }}
// //                 className="absolute right-2 top-2 z-10 flex gap-2 sm:right-3 sm:top-3"
// //               >
// //                 {/* Open PDF */}
// //                 <motion.a
// //                   href="/resume.pdf"
// //                   target="_blank"
// //                   rel="noreferrer"
// //                   aria-label="Open resume in a new tab"
// //                   whileHover={reduceMotion ? undefined : { scale: 1.12 }}
// //                   whileTap={reduceMotion ? undefined : { scale: 0.9 }}
// //                   className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
// //                 >
// //                   <ExternalLink size={18} />
// //                 </motion.a>

// //                 {/* Close */}
// //                 <motion.button
// //                   type="button"
// //                   onClick={() => setOpenPdf(false)}
// //                   aria-label="Close resume preview"
// //                   whileHover={reduceMotion ? undefined : { scale: 1.12, rotate: 90 }}
// //                   whileTap={reduceMotion ? undefined : { scale: 0.9 }}
// //                   className="cursor-pointer rounded-full bg-black/80 p-2 text-white transition-colors hover:bg-black"
// //                 >
// //                   <X size={18} />
// //                 </motion.button>
// //               </motion.div>

// //               {/* Loading spinner until the PDF has loaded */}
// //               <AnimatePresence>
// //                 {!pdfLoaded && (
// //                   <motion.div
// //                     key="pdf-loading"
// //                     initial={{ opacity: 1 }}
// //                     exit={{ opacity: 0 }}
// //                     transition={{ duration: 0.25 }}
// //                     className="absolute inset-0 z-[5] flex items-center justify-center bg-white"
// //                   >
// //                     <motion.span
// //                       aria-hidden="true"
// //                       animate={{ rotate: 360 }}
// //                       transition={{
// //                         repeat: Infinity,
// //                         duration: 0.8,
// //                         ease: "linear",
// //                       }}
// //                       className="h-8 w-8 rounded-full border-[3px] border-[#2a7fa3]/25 border-t-[#2a7fa3]"
// //                     />
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>

// //               {/* PDF */}
// //               <iframe
// //                 src="/Ahad-hossain-Resume.pdf"
// //                 className="h-full w-full"
// //                 title="Resume PDF"
// //                 onLoad={() => setPdfLoaded(true)}
// //               />
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </section>
// //   );
// // };

// // export default Hero;

// import { useEffect, useRef, useState } from "react";
// import type { FC, PointerEvent } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useInView,
//   useMotionValue,
//   useReducedMotion,
//   useSpring,
//   useTransform,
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

// // Code card: slides in from the right, then its lines type in one by one
// const cardVariants: Variants = {
//   hidden: { opacity: 0, x: 48, scale: 0.97 },
//   show: {
//     opacity: 1,
//     x: 0,
//     scale: 1,
//     transition: {
//       type: "spring",
//       stiffness: 120,
//       damping: 20,
//       delay: 0.3,
//       staggerChildren: 0.11,
//       delayChildren: 0.7,
//     },
//   },
// };

// const codeLineVariants: Variants = {
//   hidden: { opacity: 0, x: -10 },
//   show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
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

// const techChips = ["React", "Next.js", "TypeScript", "Tailwind"];

// /**
//  * The code card. It tilts a little toward the mouse (springs, mouse only),
//  * and its lines appear one after another.
//  */
// const CodeCard: FC<{ reduceMotion: boolean; active: boolean }> = ({
//   reduceMotion,
//   active,
// }) => {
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

//         {/* Code */}
//         <div className="px-4 py-5 font-mono text-[12px] leading-7 sm:px-5 sm:text-[13px]">
//           {codeLines.map((tokens, i) => (
//             <motion.div
//               key={i}
//               variants={reduceMotion ? still : codeLineVariants}
//               className="flex whitespace-pre"
//             >
//               <span className="mr-4 w-4 shrink-0 select-none text-right text-slate-600">
//                 {i + 1}
//               </span>

//               <span>
//                 {tokens.map((token, j) => (
//                   <span key={j} className={token.cls}>
//                     {token.text}
//                   </span>
//                 ))}

//                 {/* Blinking caret on the last line */}
//                 {i === codeLines.length - 1 && (
//                   <span
//                     aria-hidden="true"
//                     className="ml-1 inline-block h-4 w-[7px] translate-y-[3px] bg-[#5bb8e0] motion-safe:animate-pulse"
//                   />
//                 )}
//               </span>
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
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

//   // Loops (floating badges) only run while the hero is on screen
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
//                 className="block bg-gradient-to-r from-[#2a7fa3] via-[#7fd0ee] to-[#5bb8e0] bg-clip-text text-transparent"
//               >
//                 Ahad Hossain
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

//           {/* Tech chips */}
//           <motion.ul
//             variants={reduceMotion ? still : fadeUp}
//             className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start"
//           >
//             {techChips.map((chip) => (
//               <li
//                 key={chip}
//                 className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300"
//               >
//                 {chip}
//               </li>
//             ))}
//           </motion.ul>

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
//         </div>

//         {/* ---------- Right: code card ---------- */}
//         <CodeCard reduceMotion={reduceMotion} active={inView && !openPdf} />
//       </motion.div>

//       {/* ===================================================
//           SCROLL CUE
//       =================================================== */}
//       <motion.button
//         type="button"
//         aria-label="Scroll down"
//         onClick={() => {
//           window.scrollTo({
//             top: sectionRef.current?.offsetHeight ?? 0,
//             behavior: reduceMotion ? "auto" : "smooth",
//           });
//         }}
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1.6, duration: 0.6 }}
//         className="group absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1 rounded-full px-3 py-2 text-white/40 transition-colors duration-300 hover:text-white sm:flex"
//       >
//         <span className="text-[9px] font-medium uppercase tracking-[0.22em]">
//           Scroll
//         </span>
//         <motion.span
//           animate={
//             reduceMotion || !inView || openPdf ? { y: 0 } : { y: [0, 4, 0] }
//           }
//           transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
//         >
//           <ChevronDown size={16} strokeWidth={1.8} />
//         </motion.span>
//       </motion.button>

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
