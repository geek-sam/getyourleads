import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, MoveUpRight } from "lucide-react";

const headline = "Your next 30 conversations are one campaign away.";

const benefits = [
  "Smarter conversations",
  "More meeting opportunities",
  "Less repetitive work",
];

function MagneticLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 16 });
  const springY = useSpring(y, { stiffness: 180, damping: 16 });

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.12);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`cta-button ${primary ? "cta-button-primary" : "cta-button-secondary"}`}
    >
      <span>{children}</span>
      <ArrowUpRight size={18} strokeWidth={1.8} />
    </motion.a>
  );
}

// function ConnectionVisual() {
//   return (
//     <svg
//       className="cta-connection-visual"
//       viewBox="0 0 900 420"
//       fill="none"
//       aria-hidden="true"
//     >
//       <path
//         d="M30 300 L190 210 L340 270 L510 115 L680 190 L870 65"
//         className="cta-connection-line"
//       />
//       <path
//         d="M90 80 L250 155 L390 65 L560 220 L750 300"
//         className="cta-connection-line cta-connection-line-secondary"
//       />
//       {[
//         [30, 300],
//         [190, 210],
//         [340, 270],
//         [510, 115],
//         [680, 190],
//         [870, 65],
//         [90, 80],
//         [250, 155],
//         [390, 65],
//         [560, 220],
//         [750, 300],
//       ].map(([cx, cy], index) => (
//         <g key={index}>
//           <circle cx={cx} cy={cy} r="9" className="cta-node-halo" />
//           <circle cx={cx} cy={cy} r="3.5" className="cta-node" />
//         </g>
//       ))}
//     </svg>
//   );
// }

export default function CTASection() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const glowX = useMotionValue(-500);
  const glowY = useMotionValue(-500);
  const smoothX = useSpring(glowX, { stiffness: 55, damping: 20 });
  const smoothY = useSpring(glowY, { stiffness: 55, damping: 20 });

  const handlePointerMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    glowX.set(event.clientX - rect.left);
    glowY.set(event.clientY - rect.top);
  };

  const handlePointerLeave = () => {
    glowX.set(-500);
    glowY.set(-500);
  };

  const words = headline.split(" ");

  return (
    <section
      ref={containerRef}
      className="cta-section"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
    >
      <div className="cta-background" aria-hidden="true" />
      {/* <div className="cta-grid-pattern" aria-hidden="true" /> */}

      <motion.div
        className="cta-cursor-glow"
        style={{
          x: smoothX,
          y: smoothY,
        }}
        aria-hidden="true"
      />

      {/* <ConnectionVisual /> */}

      <div className="cta-content">
        <motion.div
          className="cta-eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="cta-eyebrow-dot" />
          Your next opportunity starts here
        </motion.div>

        <h2 className="cta-heading">
          {words.map((word, index) => (
            <motion.span
              className="cta-word"
              initial={reduceMotion ? false : { y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: reduceMotion ? 0 : index * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
              {index !== words.length - 1 && <>&nbsp;</>}
            </motion.span>
          ))}
        </h2>

        <motion.p
          className="cta-description"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: reduceMotion ? 0 : 0.45,
          }}
        >
          Stop spending hours finding prospects and following up manually. Build
          smarter campaigns, start meaningful conversations, and focus on
          turning leads into customers.
        </motion.p>

        <motion.div
          className="cta-actions"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.55,
            delay: reduceMotion ? 0 : 0.65,
          }}
        >
          <MagneticLink href="http://localhost:5173/signup" primary>
            Start your campaign
          </MagneticLink>

          <MagneticLink href="http://localhost:5173/#contact">
            Talk to our team
          </MagneticLink>
        </motion.div>

        <motion.div
          className="cta-benefits"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: reduceMotion ? 0 : 0.85,
          }}
        >
          {benefits.map((benefit, index) => (
            <span className="cta-benefit" key={benefit}>
              <span className="cta-benefit-icon">
                <MoveUpRight size={13} strokeWidth={2} />
              </span>
              {benefit}
              {index !== benefits.length - 1 && (
                <span className="cta-benefit-separator" />
              )}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="cta-bottom-glow" aria-hidden="true" />
    </section>
  );
}
