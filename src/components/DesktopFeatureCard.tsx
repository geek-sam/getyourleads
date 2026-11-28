import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import type { features } from "../data/dataConfig";
import FeatureDemo from "./FeatureDemo";

const DesktopFeatureCard = ({
  feature,
  onActive,
  cardRef,
}: {
  feature: (typeof features)[number];
  onActive: (id: string) => void;
  cardRef: (node: HTMLElement | null) => void;
}) => {
  const localRef = useRef<HTMLElement>(null);

  const isInView = useInView(localRef, {
    amount: 0.4,
    once: false,
  });

  const Icon = feature.icon;

  useEffect(() => {
    if (isInView) {
      onActive(feature.id);
    }
  }, [isInView, feature.id, onActive]);

  return (
    <motion.article
      ref={(node) => {
        localRef.current = node;
        cardRef(node);
      }}
      className="feature-scroll-card flex min-h-[600px] flex-col overflow-hidden rounded-[var(--radius-3xl)] border border-line feature-card-body"
      initial={{ opacity: 0.65, y: 25 }}
      animate={{
        opacity: isInView ? 1 : 0.65,
        y: isInView ? 0 : 12,
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Card overlay */}
      {/* <div className="absolute inset-0 bg-[#2424243c]"></div> */}
      {/* Card heading */}
      <div className="flex items-start justify-between gap-4 border-b border-line-subtle p-6 md:p-8 bg-panel">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon size={23} strokeWidth={1.8} />
          </span>

          <div>
            <span className="font-mono text-[10px] font-bold tracking-wider text-brand">
              FEATURE / {feature.number}
            </span>

            <h3 className="mt-1 font-display text-xl font-bold leading-tight text-content md:text-2xl">
              {feature.title}
            </h3>

            <p className="mt-2 max-w-xl font-ui text-sm leading-relaxed text-content-secondary">
              {feature.description}
            </p>
          </div>
        </div>

        <span className="hidden shrink-0 rounded-full bg-positive-soft px-3 py-1.5 font-ui text-[10px] font-bold text-positive sm:inline-flex">
          Product preview
        </span>
      </div>

      {/* Animated demonstration */}
      <div className="feature-demo-area relative flex flex-1 items-center justify-center overflow-hidden p-6 md:p-10">
        <div className="feature-demo-decoration" />

        <AnimatePresence mode="wait">
          {isInView && (
            <motion.div
              key={feature.id}
              className="relative z-10 w-full max-w-[490px]"
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -12,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <FeatureDemo id={feature.id} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between gap-3 border-t border-line-subtle px-6 py-4 md:px-8 bg-accent">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-positive-soft text-positive">
            <Check size={13} />
          </span>
          <span className="font-ui text-xs font-semibold text-white">
            {feature.tag}
          </span>
        </div>

        <span className="font-mono text-[10px] text-white">
          {feature.number} / 09
        </span>
      </div>
    </motion.article>
  );
};

export default DesktopFeatureCard;
