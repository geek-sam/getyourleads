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
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Desktop scroll animations
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -180]);
  // const contentOpacity = useTransform(
  //   scrollYProgress,
  //   [0, 0.75, 1],
  //   [1, 0.5, 0],
  // );

  const dashboardY = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const dashboardScale = useTransform(scrollYProgress, [0, 1], [0.75, 1]);

  const foregroundY = useTransform(scrollYProgress, [0, 0.7], [0, 220]);
  const foregroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 0.85],
    [1, 0.9, 0],
  );

  const smoothDashboardY = useSpring(dashboardY, {
    stiffness: 75,
    damping: 25,
    mass: 0.8,
  });

  const smoothForegroundY = useSpring(foregroundY, {
    stiffness: 65,
    damping: 24,
  });

  // Disable all scroll-linked effects when reduced motion is requested.
  // const staticValue = useMotionValue(0);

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
      {/* Fixed landscape background */}
      <div className="hero-background">
        <div className="hero-background-image" />
        {/* <div className="hero-background-overlay" /> */}
      </div>

      {/* Hero content */}
      <motion.div
        className="hero-content"
        style={{
          y: shouldReduceMotion ? 0 : contentY,
          // opacity: shouldReduceMotion ? 1 : contentOpacity,
        }}
      >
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
            y: smoothDashboardY,
            scale: dashboardScale,
          }}
        >
          <motion.div
            className="hero-dashboard"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    // y: [0, -12, 0],
                    rotateX: [1, -1, 1],
                    rotateY: [-1, 1, -1],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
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
          opacity: foregroundOpacity,
        }}
      >
        <img src="/images/hero-foreground-land.png" alt="" aria-hidden="true" />
      </motion.div>

      {/* Scroll indicator */}
      {/* <motion.div
        className="hero-scroll-indicator"
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span />
        Scroll to explore
      </motion.div> */}
    </section>
  );
};

export default HeroSection;
