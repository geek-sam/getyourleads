import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check } from "lucide-react";
import type { features } from "../data/dataConfig";
import FeatureDemo from "./FeatureDemo";

const MobileFeatureCard = ({
  feature,
}: {
  feature: (typeof features)[number];
}) => {
  const cardRef = useRef<HTMLElement>(null);

  const isInView = useInView(cardRef, {
    once: true,
    amount: 0.15,
  });

  const Icon = feature.icon;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="feature-mobile-card rounded-[var(--radius-2xl)] border border-line bg-panel p-5"
    >
      {/* Feature information */}
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-brand">
            FEATURE / {feature.number}
          </span>

          <h3 className="mt-1 font-display text-xl font-bold leading-tight text-content">
            {feature.title}
          </h3>

          <p className="mt-2 font-ui text-sm leading-relaxed text-content-secondary">
            {feature.description}
          </p>
        </div>
      </div>

      {/* Product demonstration */}
      <div className="feature-mobile-preview mt-6 overflow-hidden rounded-[var(--radius-xl)]">
        {isInView && <FeatureDemo id={feature.id} />}
      </div>

      <div className="mt-4 flex items-center gap-2 font-ui text-xs font-semibold text-content-secondary">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-positive-soft text-positive">
          <Check size={12} />
        </span>
        {feature.tag}
      </div>
    </motion.article>
  );
};

export default MobileFeatureCard;
