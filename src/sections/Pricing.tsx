import { useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";

type Plan = {
  id: string;
  name: string;
  price: number;
  inr: number;
  duration: string;
  leads: string;
  addonUsd: number;
  addonInr: number;
  addonDuration: string;
  popular?: boolean;
};

const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 50,
    inr: 5000,
    duration: "1 month duration",
    leads: "800",
    addonUsd: 40,
    addonInr: 4000,
    addonDuration: "1 month",
  },
  {
    id: "professional",
    name: "Professional",
    price: 250,
    inr: 25000,
    duration: "6 month duration",
    leads: "4800",
    addonUsd: 240,
    addonInr: 24000,
    addonDuration: "6 months",
    popular: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 500,
    inr: 50000,
    duration: "12 month duration",
    leads: "9600",
    addonUsd: 480,
    addonInr: 48000,
    addonDuration: "12 months",
  },
];

const features = [
  "Outreach {leads} leads in a month",
  "AI-driven personalized messaging & replies",
  "Cloud-based, human-mimicking pacing",
];

function MagneticButton({
  children,
  onClick,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 15 });
  const springY = useSpring(y, { stiffness: 180, damping: 15 });

  const handleMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * 0.1);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.15);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`pricing-button ${active ? "pricing-button-active" : ""}`}
    >
      <span>{children}</span>
      <ArrowUpRight size={17} strokeWidth={1.8} />
    </motion.button>
  );
}

function PricingCard({
  plan,
  index,
  selected,
  focused,
  addon,
  onAddonChange,
  onSelect,
  onHover,
}: {
  plan: Plan;
  index: number;
  selected: boolean;
  focused: boolean;
  addon: boolean;
  onAddonChange: () => void;
  onSelect: () => void;
  onHover: (id: string | null) => void;
}) {
  const reduceMotion = useReducedMotion();
  const totalUsd = plan.price + (addon ? plan.addonUsd : 0);
  const totalInr = plan.inr + (addon ? plan.addonInr : 0);

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: reduceMotion ? 0 : index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => onHover(plan.id)}
      onHoverEnd={() => onHover(null)}
      className={[
        "pricing-card",
        plan.popular ? "pricing-card-popular" : "",
        selected ? "pricing-card-selected" : "",
        focused && !selected ? "pricing-card-subdued" : "",
      ].join(" ")}
    >
      {plan.popular && (
        <motion.div className="pricing-popular-badge">Most popular</motion.div>
      )}

      <div className="pricing-card-content">
        <p className="pricing-plan-name">{plan.name}</p>

        <div className="pricing-price-row">
          <span className="pricing-currency">$</span>
          <motion.span
            key={totalUsd}
            initial={reduceMotion ? false : { opacity: 0.5, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="pricing-price"
          >
            {totalUsd}
          </motion.span>
        </div>

        <p className="pricing-billed">
          ₹{totalInr.toLocaleString("en-IN")} · billed once
        </p>

        <p className="pricing-duration">{plan.duration}</p>

        <ul className="pricing-features">
          {features.map((feature, featureIndex) => (
            <motion.li
              key={feature}
              initial={reduceMotion ? false : { opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: reduceMotion
                  ? 0
                  : index * 0.12 + featureIndex * 0.09 + 0.2,
              }}
            >
              <span className="pricing-check">
                <Check size={13} strokeWidth={2.5} />
              </span>
              <span>{feature.replace("{leads}", plan.leads)}</span>
            </motion.li>
          ))}
        </ul>

        <motion.label
          whileTap={reduceMotion ? undefined : { scale: 0.99 }}
          className={`pricing-addon ${addon ? "pricing-addon-checked" : ""}`}
        >
          <input
            type="checkbox"
            checked={addon}
            onChange={onAddonChange}
            aria-label={`Add LinkedIn Sales Navigator to ${plan.name}`}
          />
          <span className="pricing-addon-checkbox">
            {addon && <Check size={13} strokeWidth={3} />}
          </span>

          <span className="pricing-addon-copy">
            <strong>Add LinkedIn Sales Navigator</strong>
            <small>
              {plan.addonDuration} · +${plan.addonUsd} / ₹
              {plan.addonInr.toLocaleString("en-IN")}
            </small>
          </span>
        </motion.label>

        <MagneticButton active={selected} onClick={onSelect}>
          {selected ? "Selected" : "Buy now"}
        </MagneticButton>
      </div>
    </motion.article>
  );
}

export default function PricingSection({
  onSelectPlan,
}: {
  onSelectPlan?: (plan: Plan, includeAddon: boolean) => void;
}) {
  const reduceMotion = useReducedMotion();
  const [selectedPlan, setSelectedPlan] = useState("professional");
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [addons, setAddons] = useState<Record<string, boolean>>({
    starter: false,
    professional: false,
    enterprise: false,
  });

  const focusedPlan = hoveredPlan || selectedPlan;

  const toggleAddon = (id: string) => {
    setAddons((current) => ({
      ...current,
      [id]: !current[id],
    }));
  };

  const selectPlan = (plan: Plan) => {
    setSelectedPlan(plan.id);
    onSelectPlan?.(plan, addons[plan.id]);
  };

  return (
    <section id="pricing" className="pricing-section py-20">
      <div className="mx-auto w-full max-w-[var(--container-2xl)]">
        <motion.div
          className="pricing-heading mx-auto mb-16 max-w-2xl text-center md:mb-20"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex uppercase items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-ui text-xs font-bold tracking-wider text-content-secondary">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Simple, transparent pricing
          </span>
          <h2>
            Choose a plan <br />
            <span className="text-brand"> that matches your ambition.</span>
          </h2>
          <p>
            Every plan runs with AI-driven personalized messaging & replies —
            outreach volume scales with your plan, and how long you lock in the
            rate.
          </p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              index={index}
              selected={selectedPlan === plan.id}
              focused={focusedPlan === plan.id}
              addon={addons[plan.id]}
              onAddonChange={() => toggleAddon(plan.id)}
              onSelect={() => selectPlan(plan)}
              onHover={setHoveredPlan}
            />
          ))}
        </div>

        <motion.p
          className="pricing-footnote"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Secure checkout via PayPal · Prices shown in USD, INR equivalent
          charged for India-billed accounts · Sales Navigator add-on is $40 /
          ₹4,000 per month of plan
        </motion.p>
      </div>
    </section>
  );
}
