import { useRef } from "react";
import {
  easeInOut,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { heroAssets, heroContent } from "./heroConfig";

/**
 * Scroll-driven hero.
 *
 * The <section> is 200vh tall and contains a `sticky` 100vh stage, so the stage is
 * pinned for exactly one viewport of scrolling. `p` runs 0 → 1 over that distance and
 * every layer below is a pure function of it (values measured from the reference recording):
 *
 *   text         0 → -100vh             scrolls away 1:1 and slides under the header
 *   background   0 → -10vh → -81vh      lags ~0.2vh at first, then tracks the scroll
 *   dashboard    0 → -100vh, 1 → 1.16×  rises 1:1 and grows (eased, centre origin)
 *   foreground   +100vh → 0             hills + people rise 1:1 ABOVE the dashboard
 *                                       (its wavy crest "cuts" the dashboard) and
 *                                       carries the logo marquee
 */

const headline = [
  "Book",
  "more",
  "meetings",
  "without",
  "living",
  "on",
  "LinkedIn.",
];

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  // A touch of smoothing so wheel ticks don't look steppy. Over-damped → no overshoot.
  const smooth = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 100,
    mass: 0.5,
    restDelta: 0.0005,
  });
  const p = reduce ? scrollYProgress : smooth;

  const textY = useTransform(p, [0, 1], ["0vh", "-100vh"]);
  const bgY = useTransform(p, [0, 0.3, 1], ["0vh", "-10vh", "-81vh"]);
  const dashY = useTransform(p, [0, 1], ["0vh", "-100vh"]);
  const dashScale = useTransform(p, [0.1, 0.75], [1, 1.16], {
    ease: easeInOut,
  });
  const fgY = useTransform(p, [0, 1], ["100vh", "0vh"]);

  // =========================================
  // TEXT REVEAL ANIMATION
  // =========================================
  const revealVariants = {
    hidden: {
      opacity: 0,
      y: 35,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <section ref={ref} className="sticky -top-[90vh] h-[200vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#2a175e]">
        {/* 1 ─ sky → hills scene */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-x-0 top-0 z-0 h-[190vh] will-change-transform"
        >
          <img
            src={heroAssets.background}
            alt=""
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
          {/* keeps the headline readable on any replacement photo */}
          <div className="absolute inset-x-0 top-0 h-[60vh] bg-gradient-to-b from-[#1a0b4d]/30 to-transparent" />
        </motion.div>

        {/* 2 ─ dashboard (scales + rises) */}
        <div className="absolute inset-x-0 top-[87vh] z-10 flex justify-center">
          <motion.img
            src={heroAssets.dashboard}
            alt="Product dashboard preview"
            draggable={false}
            style={{ y: dashY, scale: dashScale }}
            className="w-[clamp(340px,48vw,1000px)] origin-center rounded-t-[10px] shadow-2xl shadow-black/25 will-change-transform"
          />
        </div>

        {/* 3 ─ foreground hills + people + marquee, painted over the dashboard */}
        <motion.div
          style={{ y: fgY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 will-change-transform"
        >
          <img
            src={heroAssets.foreground}
            alt=""
            draggable={false}
            className="block h-auto min-h-[50vh] w-full select-none object-cover object-top"
          />
          {/* <LogoMarquee className="pointer-events-auto absolute inset-x-0 bottom-[16.5vh]" /> */}
        </motion.div>

        {/* 4 ─ headline block */}
        <motion.div className="hero-content">
          <motion.div
            style={{ y: textY }}
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: reduce ? 0 : 0.11,
                  delayChildren: 0.2,
                },
              },
            }}
            className="absolute inset-x-0 top-0 z-30 px-5 pt-[clamp(150px,24.5vh,260px)] text-center text-white will-change-transform"
          >
            <h1 className="hero-heading">
              {headline.map((word, index) => (
                <motion.span
                  key={word + index}
                  className={`hero-word`}
                  variants={revealVariants}
                >
                  {word}
                  {index !== headline.length - 1 && <>&nbsp;</>}
                </motion.span>
              ))}
            </h1>
            <motion.p className="hero-description" variants={revealVariants}>
              AI-powered outreach that finds the right people, starts meaningful
              conversations, and keeps your pipeline moving — without living in
              your inbox or calendar.
            </motion.p>
            <motion.div className="hero-actions" variants={revealVariants}>
              <motion.a
                href="#signup"
                className="hero-btn hero-btn-primary min-w-[200px]"
                whileHover={
                  reduce
                    ? {}
                    : {
                        scale: 1.045,
                        y: -3,
                      }
                }
                whileTap={reduce ? {} : { scale: 0.97 }}
              >
                Start Free
                <span aria-hidden="true">↗</span>
              </motion.a>

              <motion.a
                href="#how-it-works"
                className="hero-btn hero-btn-secondary min-w-[200px]"
                whileHover={
                  reduce
                    ? {}
                    : {
                        scale: 1.035,
                        y: -3,
                      }
                }
                whileTap={reduce ? {} : { scale: 0.97 }}
              >
                <span className="hero-play-icon">▶</span>
                See how it works
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
