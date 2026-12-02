import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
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

  // const Icon = feature.icon;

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
      className="feature-scroll-card flex min-h-[600px] flex-col overflow-hidden rounded-sm border border-line feature-card-body"
      initial={{ opacity: 0.65, y: 25 }}
      animate={{
        opacity: isInView ? 1 : 0.65,
        y: isInView ? 0 : 12,
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        backgroundImage: `url("${feature.banner}")`,
      }}
    >
      {/* Card overlay */}
      {/* <div className="absolute inset-0 bg-[#2424243c]"></div> */}
      {/* Card heading */}
      <div className="flex relative items-start justify-between gap-4 p-6 md:p-8 ">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent"></div>
        <div className="flex items-start gap-4">
          {/* overlay from dark top to transperent bottom  */}
          <div className="relative z-10">
            <span className="font-mono text-xs font-regular tracking-wider text-[var(--color-primary-muted)]">
              FEATURE / {feature.number}
            </span>

            <h3 className="mt-1 font-display text-xl font-bold leading-tight tracking-tight text-content-inverse md:text-3xl">
              {feature.title}
            </h3>

            <p className="mt-2 max-w-xl font-ui font-light text-sm leading-relaxed text-content-inverse">
              {feature.description}
            </p>
          </div>
        </div>
      </div>

      {/* Animated demonstration */}
      {/* <div className="feature-demo-area relative flex flex-1 items-center justify-center overflow-hidden p-6 md:p-10">
        <div className="feature-demo-decoration" />

        <AnimatePresence mode="wait">
          {isInView && (
            <motion.div
              key={feature.id}
              className="relative z-10 w-full max-w-[600px]"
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
      </div> */}
    </motion.article>
  );
};

export default DesktopFeatureCard;
