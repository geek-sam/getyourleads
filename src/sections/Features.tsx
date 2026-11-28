import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { features } from "../data/dataConfig";
import MobileFeatureCard from "../components/MobileFeatureCard";
import DesktopFeatureCard from "../components/DesktopFeatureCard";

const FeatureSection = () => {
  const [activeFeature, setActiveFeature] = useState("sourcing");
  const reducedMotion = useReducedMotion();
  const previewRefs = useRef<(HTMLElement | null)[]>([]);

  const active = features.find((feature) => feature.id === activeFeature)!;

  return (
    <section
      id="features"
      className="feature-section relative overflow-x-clip bg-page px-page-x py-section"
    >
      <div className="mx-auto w-full max-w-[var(--container-2xl)]">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-3xl md:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-ui text-xs font-bold tracking-wider text-content-secondary">
            <Sparkles size={14} className="text-brand" />
            EVERYTHING WORKS TOGETHER
          </span>

          <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-content md:text-6xl">
            More than outreach.
            <span className="block text-brand">Your entire growth engine.</span>
          </h2>

          <p className="mt-5 max-w-2xl font-ui text-base leading-relaxed text-content-secondary md:text-lg">
            From finding the right people to booking meetings, every part of
            your outreach works together in one intelligent system.
          </p>
        </motion.div>

        {/* =====================================
    DESKTOP: STICKY NAV + SCROLL PREVIEWS
====================================== */}

        <div className="hidden lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-10 xl:grid-cols-[290px_minmax(0,1fr)] xl:gap-14">
          {/* LEFT: STICKY FEATURE NAVIGATION */}
          <aside className="feature-sticky-nav sticky top-28 flex flex-col">
            <div className="mb-5 flex items-center justify-between px-2">
              <span className="font-ui text-sm font-bold text-content">
                Explore features
              </span>

              <span className="font-mono text-[10px] text-content-tertiary">
                09 TOTAL
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {features.map((feature) => {
                // const Icon = feature.icon;
                const isActive = activeFeature === feature.id;

                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => {
                      const index = features.findIndex(
                        (item) => item.id === feature.id,
                      );

                      previewRefs.current[index]?.scrollIntoView({
                        behavior: reducedMotion ? "auto" : "smooth",
                        block: "center",
                      });
                    }}
                    aria-pressed={isActive}
                    className={`feature-list-item flex w-full items-center gap-3 rounded-md border-b px-3 py-3 text-left ${
                      isActive
                        ? "feature-list-item-active"
                        : "border-transparent bg-transparent hover:border-line hover:bg-panel"
                    }`}
                  >
                    {/* <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isActive
                          ? "bg-brand text-white"
                          : "bg-panel text-content-secondary"
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.8} />
                    </span> */}

                    <span className="min-w-0 flex-1">
                      <span className="mb-0.5 font-mono text-[9px] font-semibold text-content-tertiary">
                        {feature.number}
                      </span>

                      <span className="ml-5 font-ui text-xs font-bold leading-snug text-content">
                        {feature.title}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={14}
                      className={`shrink-0 ${
                        isActive
                          ? "text-brand opacity-100"
                          : "text-content-tertiary opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Navigation progress */}
            <div className="mt-6 px-2">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-ui text-[10px] text-content-tertiary">
                  Your growth engine
                </span>

                <span className="font-mono text-[10px] font-bold text-brand">
                  {active.number}/09
                </span>
              </div>

              <div className="h-1 overflow-hidden rounded-full bg-page-tertiary">
                <motion.div
                  className="h-full rounded-full bg-brand"
                  animate={{
                    width: `${(Number(active.number) / features.length) * 100}%`,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            </div>
          </aside>

          {/* RIGHT: SCROLLING PREVIEW CARDS */}
          <div className="flex min-w-0 flex-col gap-8">
            {features.map((feature, index) => (
              <DesktopFeatureCard
                key={feature.id}
                feature={feature}
                onActive={setActiveFeature}
                cardRef={(node) => {
                  previewRefs.current[index] = node;
                }}
              />
            ))}
          </div>
        </div>

        {/* =====================================
            MOBILE / TABLET: STACKED CARDS
        ====================================== */}

        <div className="grid grid-cols-1 gap-5 lg:hidden">
          {features.map((feature) => (
            <MobileFeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
