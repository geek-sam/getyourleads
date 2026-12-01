import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";

import { Send, Headset, MonitorOff, UserRoundCheck } from "lucide-react";

const metrics = [
  {
    id: 1,
    value: 150,
    suffix: "+",
    label: "messages/day",
    description: "Consistent outreach at scale.",
    icon: Send,
  },
  {
    id: 2,
    value: 24,
    suffix: "/7",
    label: "live reply coverage",
    description: "Never miss an opportunity to connect.",
    icon: Headset,
  },
  {
    id: 3,
    value: 0,
    suffix: "",
    label: "browser tabs to babysit",
    description: "Your outreach runs without the busywork.",
    icon: MonitorOff,
  },
  {
    id: 4,
    value: 100,
    suffix: "%",
    label: "human-like posting",
    description: "Natural interactions, not robotic activity.",
    icon: UserRoundCheck,
  },
];

const MetricCounter = ({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) => {
  const counterRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(counterRef, {
    once: true,
    amount: 0.8,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span
      ref={counterRef}
      className="tabular-nums"
      aria-label={`${value}${suffix}`}
    >
      {count}
      {suffix}
    </span>
  );
};

const MetricsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.25,
  });

  return (
    <section
      ref={sectionRef}
      className="metrics-section relative overflow-hidden bg-page px-page-x pt-section next-section"
    >
      <div className="mx-auto w-full max-w-[var(--container-2xl)]">
        {/* Section heading */}
        <motion.div
          className="mx-auto mb-16 max-w-2xl text-center md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-ui text-xs font-bold tracking-wider text-content-secondary">
            <span className="h-2 w-2 rounded-full bg-brand" />
            OUTREACH WITHOUT THE BUSYWORK
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-content sm:text-5xl md:text-6xl">
            Your pipeline keeps moving.
            <span className="block text-brand">Even when you don't.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-ui text-base leading-relaxed text-content-secondary">
            Less manual work, more meaningful conversations. Everything your
            outreach needs to keep running.
          </p>
        </motion.div>

        {/* Metrics cards */}
        <div className="relative">
          {/* Connecting line */}
          <motion.div
            className="metrics-connector hidden md:block"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{
              duration: 1.4,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={metric.id}
                  className="metrics-card group relative flex flex-col rounded-[var(--radius-2xl)] border border-line bg-panel p-7 md:p-8"
                  initial={{
                    opacity: 0,
                    y: 35,
                    scale: 0.97,
                  }}
                  animate={
                    isInView
                      ? {
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }
                      : {
                          opacity: 0,
                          y: 35,
                          scale: 0.97,
                        }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.25 + index * 0.13,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                    rotateX: 2,
                    rotateY: -2,
                    scale: 1.015,
                    transition: {
                      duration: 0.3,
                      ease: "easeOut",
                    },
                  }}
                  style={{
                    transformPerspective: 1000,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Animated icon */}
                  <motion.div
                    className="metrics-icon flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand"
                    initial={{
                      opacity: 0,
                      scale: 0.7,
                      rotate: -15,
                    }}
                    animate={
                      isInView
                        ? {
                            opacity: 1,
                            scale: 1,
                            rotate: 0,
                          }
                        : {
                            opacity: 0,
                            scale: 0.7,
                            rotate: -15,
                          }
                    }
                    transition={{
                      duration: 0.55,
                      delay: 0.5 + index * 0.13,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Icon size={22} strokeWidth={1.8} />
                  </motion.div>

                  {/* Metric */}
                  <div className="mt-8">
                    <div className="font-display text-5xl font-extrabold leading-none tracking-tight text-content md:text-6xl">
                      <MetricCounter
                        value={metric.value}
                        suffix={metric.suffix}
                      />
                    </div>

                    <h3 className="mt-4 font-ui text-base font-bold leading-snug text-content">
                      {metric.label}
                    </h3>

                    <p className="mt-3 font-ui text-sm leading-relaxed text-content-secondary">
                      {metric.description}
                    </p>
                  </div>

                  {/* Bottom accent */}
                  <div className="metrics-card-accent" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
