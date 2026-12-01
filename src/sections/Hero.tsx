import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  // useMotionValue,
} from "framer-motion";
import { useRef } from "react";

const headline = [
  "Book",
  "more",
  "meetings",
  "without",
  "living",
  "on",
  "LinkedIn.",
];

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const animationTrackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: animationTrackRef,
    offset: ["start start", "end start"],
  });

  // Background moves upward
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -500]);

  // Desktop scroll animations
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -450]);
  // const contentOpacity = useTransform(
  //   scrollYProgress,
  //   [0, 0.75, 1],
  //   [1, 0.5, 0],
  // );

  // Dashboard moves upward
  const dashboardY = useTransform(scrollYProgress, [0, 1], [0, -460]);
  // Dashboard scales up
  const dashboardScale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  const foregroundY = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    [0, -350, -320],
  );

  // =========================================
  // SMOOTH SPRING ANIMATIONS
  // =========================================

  const smoothBackgroundY = useSpring(backgroundY, {
    stiffness: 65,
    damping: 24,
    mass: 0.8,
  });

  const smoothContentY = useSpring(contentY, {
    stiffness: 65,
    damping: 24,
    mass: 0.8,
  });

  const smoothDashboardY = useSpring(dashboardY, {
    stiffness: 75,
    damping: 25,
    mass: 0.8,
  });

  const smoothDashboardScale = useSpring(dashboardScale, {
    stiffness: 65,
    damping: 24,
    mass: 0.8,
  });

  const smoothForegroundY = useSpring(foregroundY, {
    stiffness: 65,
    damping: 24,
  });

  // Disable all scroll-linked effects when reduced motion is requested.
  // const staticValue = useMotionValue(0);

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
    <section ref={heroRef} className="hero-section">
      {/* Scroll animation tracking area */}
      <div
        ref={animationTrackRef}
        className="hero-scroll-track"
        aria-hidden="true"
      />
      {/* Sticky visual stage */}
      <div className="hero-sticky-stage">
        {/* Background landscape */}
        <motion.div
          className="hero-background"
          style={{
            y: shouldReduceMotion ? 0 : smoothBackgroundY,
          }}
        >
          <div className="hero-background-image" />
        </motion.div>

        {/* Hero content */}
        <motion.div className="hero-content">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.11,
                  delayChildren: 0.2,
                },
              },
            }}
            style={{
              y: shouldReduceMotion ? 0 : smoothContentY,
            }}
          >
            <motion.div className="hero-eyebrow" variants={revealVariants}>
              <span className="hero-eyebrow-dot" />
              AI-POWERED LINKEDIN OUTREACH
            </motion.div>

            <h1 className="hero-heading">
              {headline.map((word, index) => (
                <motion.span
                  key={word + index}
                  className={`hero-word ${
                    word === "living" ? "hero-highlight" : ""
                  }`}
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
                className="hero-btn hero-btn-primary"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.045,
                        y: -3,
                      }
                }
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              >
                Start Free
                <span aria-hidden="true">↗</span>
              </motion.a>

              <motion.a
                href="#how-it-works"
                className="hero-btn hero-btn-secondary"
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1.035,
                        y: -3,
                      }
                }
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              >
                <span className="hero-play-icon">▶</span>
                See how it works
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Floating dashboard - desktop animation only */}
          <motion.div
            className="hero-dashboard-wrap"
            style={{
              y: shouldReduceMotion ? 0 : smoothDashboardY,
              scale: shouldReduceMotion ? 1 : smoothDashboardScale,
            }}
          >
            <motion.div
              className="hero-dashboard"
              // transition={{
              //   duration: 7,
              //   repeat: Infinity,
              //   ease: "easeInOut",
              // }}
            >
              <img
                src="/images/campaign-dashboard.png"
                alt="GetYourLeads campaign dashboard showing outreach performance"
                className="hero-dashboard-image"
              />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Foreground - hidden on mobile */}
        <motion.div
          className="hero-foreground hidden md:block"
          style={{
            y: smoothForegroundY,
            // opacity: foregroundOpacity,
          }}
        >
          <img
            src="/images/hero-foreground-land.png"
            alt=""
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
