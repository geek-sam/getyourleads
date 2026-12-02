import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

type ClosingSectionProps = {
  background: string;
  foreground: string;
  logo: string;
};

export default function ClosingSection({
  background,
  foreground,
  logo,
}: ClosingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 35,
    mass: 0.5,
  });

  const p = reduceMotion ? scrollYProgress : progress;

  // Headline moves out of the viewport
  const textY = useTransform(p, [0, 0.25], ["0vh", "-100vh"]);

  const textOpacity = useTransform(p, [0, 0.12, 0.23], [1, 1, 0]);

  // Landscape moves slightly to create depth
  const backgroundY = useTransform(p, [0, 1], ["0vh", "-8vh"]);

  // Logo rises from behind the hills
  const logoY = useTransform(p, [0, 0.7, 1], ["52vh", "-12vh", "-38vh"]);

  const logoScale = useTransform(p, [0, 0.65, 1], [0.75, 1, 1.1]);

  const logoOpacity = useTransform(p, [0, 0.15, 0.8, 1], [0, 0.8, 1, 0.5]);

  // Foreground hills remain above the logo
  const foregroundY = useTransform(p, [0, 1], ["0vh", "0vh"]);

  return (
    <section ref={sectionRef} className="relative h-[120vh] bg-[#5149f5] z-10">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background landscape */}
        <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
          <img src={background} alt="" className="h-full w-full object-cover" />

          <div className="absolute inset-0 bg-[#4738df]/20" />
        </motion.div>

        {/* Large logo behind the foreground hills */}
        <motion.div
          style={{
            y: logoY,
            scale: logoScale,
            opacity: logoOpacity,
          }}
          className="absolute inset-x-0 top-0 z-10 flex justify-center"
        >
          <img
            src={logo}
            alt=""
            className="w-[65vw] max-w-[950px] object-contain"
          />
        </motion.div>

        {/* Foreground hills */}
        <motion.div
          style={{ y: foregroundY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
        >
          <img
            src={foreground}
            alt=""
            className="block h-auto w-full object-contain object-bottom"
          />
        </motion.div>

        {/* Headline and CTA */}
        <motion.div
          style={{
            y: textY,
            opacity: textOpacity,
          }}
          className="absolute inset-x-0 top-0 z-30 px-5 pt-[12vh] text-center text-white"
        >
          <h2 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-5xl">
            Your next 30 conversations
            <br />
            are one campaign away.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm text-white/80 sm:text-base">
            Stop spending hours finding prospects and following up manually.
            Build smarter campaigns, start meaningful conversations, and focus
            on turning leads into customers.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#contact"
              className="rounded-sm min-w-[200px] bg-[#7c46f1] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#6935d8]"
            >
              Request a demo
            </a>

            <a
              href="#features"
              className="rounded-sm min-w-[200px] bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-neutral-100"
            >
              See it in action
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
