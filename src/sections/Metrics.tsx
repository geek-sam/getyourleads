import { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";

import { Send, Headset, MonitorOff, UserRoundCheck } from "lucide-react";

const metrics = [
  {
    id: 1,
    value: 150,
    suffix: "+",
    label: "Messages per day",
    description: "Consistent outreach at scale.",
    icon: Send,
  },
  {
    id: 2,
    value: 24,
    suffix: "/7",
    label: "Live reply coverage",
    description: "Never miss an opportunity to connect.",
    icon: Headset,
  },
  {
    id: 3,
    value: 0,
    suffix: "",
    label: "Browser tabs to babysit",
    description: "Your outreach runs without the busywork.",
    icon: MonitorOff,
  },
  {
    id: 4,
    value: 100,
    suffix: "%",
    label: "Human-like posting",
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

const MetricCard = ({
  metric,
  index,
  isInView,
}: {
  metric: (typeof metrics)[number];
  index: number;
  isInView: boolean;
}) => {
  const Icon = metric.icon;

  return (
    <motion.div
      className="metrics-card group relative flex min-h-[220px] flex-col rounded-[var(--radius-sm)] border border-line bg-panel p-6 md:p-7"
      initial={{
        opacity: 0,
        y: 35,
        scale: 0.97,
      }}
      animate={
        isInView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 35, scale: 0.97 }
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
        className="metrics-icon flex h-11 w-11 items-center justify-center rounded-sm bg-brand-soft text-brand"
        initial={{
          opacity: 0,
          scale: 0.7,
          rotate: -15,
        }}
        animate={
          isInView
            ? { opacity: 1, scale: 1, rotate: 0 }
            : { opacity: 0, scale: 0.7, rotate: -15 }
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
      <div className="mt-6">
        <div className="font-display text-4xl font-semibold leading-none tracking-tight text-content md:text-5xl">
          <MetricCounter value={metric.value} suffix={metric.suffix} />
        </div>

        <h3 className="mt-4 font-ui text-base font-semibold leading-snug text-content">
          {metric.label}
        </h3>

        <p className="mt-2 font-ui text-sm leading-relaxed text-content-secondary">
          {metric.description}
        </p>
      </div>

      {/* Bottom accent */}
      {/* <div className="metrics-card-accent" /> */}
    </motion.div>
  );
};

const MetricsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.15,
  });

  return (
    <section
      ref={sectionRef}
      className="metrics-section relative z-10 bg-page-secondary px-page-x py-section"
    >
      <div className="mx-auto w-full max-w-[var(--container-xl)]">
        {/* Section heading */}
        <motion.div
          className="mx-auto mb-16 text-left md:text-center max-w-2xl md:mb-20"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h2 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-content sm:text-3xl md:text-5xl">
            Your pipeline keeps moving.
            <span className="block">Even when you don't.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl font-ui text-lg font-light leading-relaxed text-content-secondary">
            Less manual work, more meaningful conversations. Everything your
            outreach needs to keep running.
          </p>
        </motion.div>

        {/* Three-column layout */}
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_0.95fr_1fr] lg:gap-8">
          {/* Left cards */}
          <div className="relative z-10 order-2 flex flex-col gap-5 lg:order-1">
            <MetricCard metric={metrics[0]} index={0} isInView={isInView} />

            <MetricCard metric={metrics[1]} index={1} isInView={isInView} />
          </div>

          {/* Center image */}
          <motion.div
            className="relative order-1 mx-auto w-full max-w-[380px] lg:order-2 lg:max-w-none"
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={
              isInView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 30, scale: 0.94 }
            }
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Background glow */}
            <div className="absolute inset-8 rounded-md bg-brand/15 blur-[90px]" />

            {/* Image container - 4:5 */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-line bg-panel shadow-2xl">
              <img
                src="/images/metrics-center-image.png"
                alt="AI-powered LinkedIn outreach platform"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right cards */}
          <div className="relative z-10 order-3 flex flex-col gap-5">
            <MetricCard metric={metrics[2]} index={2} isInView={isInView} />

            <MetricCard metric={metrics[3]} index={3} isInView={isInView} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
