import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type StatItem = {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  progress: number;
  icon: "messages" | "clock" | "interruptions" | "human";
  accent: "green" | "red";
};

const stats: StatItem[] = [
  {
    id: "01",
    value: 150,
    suffix: "+",
    label: "Messages per day",
    description: "Consistent outreach at scale.",
    progress: 85,
    icon: "messages",
    accent: "green",
  },
  {
    id: "02",
    value: 24,
    suffix: "/7",
    label: "Always operational",
    description: "Your campaigns keep running.",
    progress: 100,
    icon: "clock",
    accent: "green",
  },
  {
    id: "03",
    value: 0,
    suffix: "",
    label: "Manual interruptions",
    description: "Less repetitive work, more focus.",
    progress: 100,
    icon: "interruptions",
    accent: "red",
  },
  {
    id: "04",
    value: 100,
    suffix: "%",
    label: "Human-like interactions",
    description: "Natural, personalized communication.",
    progress: 100,
    icon: "human",
    accent: "green",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const StatIcon = ({ type }: { type: StatItem["icon"] }) => {
  const iconClass = "h-5 w-5";

  switch (type) {
    case "messages":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
          <path d="M8 12h.01M12 12h.01M16 12h.01" />
        </svg>
      );

    case "clock":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "interruptions":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m8.5 8.5 7 7m0-7-7 7" />
        </svg>
      );

    case "human":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
          <path d="m9 12 3 2 3-2" />
        </svg>
      );
  }
};

const AnimatedCounter = ({
  value,
  suffix,
  active,
  reducedMotion,
}: {
  value: number;
  suffix: string;
  active: boolean;
  reducedMotion: boolean | null;
}) => {
  const [count, setCount] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      setCount(value);
      return;
    }

    const duration = 1600;
    const startTime = performance.now();
    let frameId = 0;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out animation
      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(value * easedProgress));

      if (progress < 1) {
        frameId = requestAnimationFrame(updateCounter);
      }
    };

    frameId = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(frameId);
  }, [active, value, reducedMotion]);

  return (
    <span className="tabular-nums">
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const StatCard = ({
  stat,
  active,
  reducedMotion,
}: {
  stat: StatItem;
  active: boolean;
  reducedMotion: boolean | null;
}) => {
  const isRed = stat.accent === "red";

  return (
    <motion.div
      variants={cardVariants}
      whileHover={
        reducedMotion
          ? {}
          : {
              y: -7,
              scale: 1.015,
            }
      }
      className="
        group relative flex h-full
        flex-col overflow-hidden
        rounded-[var(--radius-xl)]
        border border-line
        bg-panel
        p-6
        transition-colors duration-300
        hover:border-line-strong
        hover:bg-panel-hover
        hover:shadow-card
        md:p-7
      "
    >
      {/* Hover ambient glow */}
      <div
        className={`
          pointer-events-none absolute
          -right-20 -top-20
          h-48 w-48 rounded-full
          blur-[80px]
          transition-opacity duration-500
          opacity-0 group-hover:opacity-100
          ${isRed ? "bg-brand/15" : "bg-accent/10"}
        `}
      />

      {/* Top row */}
      <div
        className="
        relative z-10
        flex items-center justify-between
      "
      >
        <div
          className={`
            flex h-11 w-11 items-center
            justify-center rounded-xl
            border
            transition-all duration-300
            group-hover:scale-110
            ${
              isRed
                ? "border-brand/20 bg-brand/10 text-brand"
                : "border-accent/20 bg-accent/10 text-accent"
            }
          `}
        >
          <StatIcon type={stat.icon} />
        </div>

        <span
          className="
          text-[10px] font-semibold
          tracking-[0.12em]
          text-content-muted
        "
        >
          {stat.id} / 04
        </span>
      </div>

      {/* Number */}
      <div
        className="
        relative z-10 mt-9
        flex items-baseline gap-1
      "
      >
        <motion.p
          className="
            text-[clamp(2.5rem,4vw,3.75rem)]
            font-extrabold leading-none
            tracking-[-0.065em]
            text-content
          "
        >
          <AnimatedCounter
            value={stat.value}
            suffix={stat.suffix}
            active={active}
            reducedMotion={reducedMotion}
          />
        </motion.p>
      </div>

      {/* Label */}
      <h3
        className="
        relative z-10 mt-4
        text-sm font-bold
        text-content
      "
      >
        {stat.label}
      </h3>

      <p
        className="
        relative z-10 mt-2
        text-xs leading-relaxed
        text-content-muted
      "
      >
        {stat.description}
      </p>

      {/* Progress indicator */}
      <div
        className="
        relative z-10 mt-auto pt-8
      "
      >
        <div
          className="
          mb-2 flex items-center
          justify-between
          text-[10px]
        "
        >
          <span className="text-content-muted">Performance indicator</span>

          <span
            className={`
              font-semibold
              ${isRed ? "text-brand" : "text-accent"}
            `}
          >
            {stat.progress}%
          </span>
        </div>

        <div
          className="
          h-1 overflow-hidden
          rounded-full bg-page-elevated
        "
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: active ? `${stat.progress}%` : "0%",
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.5,
              delay: reducedMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className={`
              h-full rounded-full
              ${isRed ? "bg-brand" : "bg-accent"}
            `}
          />
        </div>
      </div>

      {/* Corner decorative indicator */}
      <div
        className="
        absolute bottom-6 right-6
        h-1.5 w-1.5 rounded-full
        bg-accent/30
        transition-all duration-300
        group-hover:scale-150
        group-hover:bg-accent
      "
      />
    </motion.div>
  );
};

const Statistics = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.25,
  });

  const reducedMotion = useReducedMotion();

  return (
    <section
      id="statistics"
      ref={sectionRef}
      className="
        relative overflow-hidden
        bg-page-secondary
        py-section
      "
    >
      {/* =====================================
          BACKGROUND DECORATION
      ====================================== */}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="
          absolute -left-40 top-1/2
          h-[400px] w-[400px]
          -translate-y-1/2
          rounded-full bg-accent/5
          blur-[130px]
        "
        />

        <div
          className="
          absolute -right-40 top-0
          h-[350px] w-[350px]
          rounded-full bg-brand/5
          blur-[130px]
        "
        />

        <div
          className="
          absolute inset-x-0 top-0
          h-px bg-gradient-to-r
          from-transparent via-line-strong
          to-transparent
        "
        />
      </div>

      <div
        className="
        section-container relative z-10
      "
      >
        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mb-12 flex flex-col
            items-center text-center
          "
        >
          {/* Eyebrow */}
          <div
            className="
            mb-5 flex items-center gap-2
            text-[10px] font-bold
            uppercase tracking-[0.2em]
            text-accent
          "
          >
            <span
              className="
              h-px w-6 bg-accent/60
            "
            />
            The numbers behind the system
            <span
              className="
              h-px w-6 bg-accent/60
            "
            />
          </div>

          <h2
            className="
            max-w-3xl
            text-[clamp(2rem,4vw,3.5rem)]
            font-extrabold
            leading-[1.12]
            tracking-[-0.055em]
            text-content
          "
          >
            More conversations.
            <br />
            <span className="text-gradient">Less manual effort.</span>
          </h2>

          <p
            className="
            mt-5 max-w-xl
            text-sm leading-relaxed
            text-content-secondary
            md:text-base
          "
          >
            Designed to keep your outreach moving, your workflow organized, and
            your focus where it matters most.
          </p>
        </motion.div>

        {/* =====================================
            STATISTICS GRID
        ====================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            grid grid-cols-1 gap-4
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              stat={stat}
              active={isInView}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>

        {/* =====================================
            BOTTOM INFORMATION STRIP
        ====================================== */}

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="
            mt-8 flex flex-col
            items-center justify-between
            gap-4 rounded-xl
            border border-line-subtle
            bg-panel/40
            px-5 py-4
            sm:flex-row
          "
        >
          <div
            className="
            flex items-center gap-3
          "
          >
            <span
              className="
              relative flex h-2 w-2
              items-center justify-center
            "
            >
              <span
                className="
                absolute h-full w-full
                animate-ping rounded-full
                bg-accent/40
              "
              />
              <span
                className="
                relative h-1.5 w-1.5
                rounded-full bg-accent
              "
              />
            </span>

            <p
              className="
              text-xs font-medium
              text-content-secondary
            "
            >
              Built for consistent outreach.
            </p>
          </div>

          <p
            className="
            text-[10px]
            text-content-muted
          "
          >
            Less busywork. More meaningful engagement.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Statistics;
