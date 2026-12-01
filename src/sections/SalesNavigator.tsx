import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Mail,
  Link2,
  ShieldCheck,
  Sparkles,
  Book,
} from "lucide-react";

const licenseFeatures = [
  "LinkedIn Sales Navigator licence",
  "Activated on your LinkedIn account",
  "Validity: 28 days",
];

const paymentMethods = ["PayPal", "VISA", "Mastercard", "+ more"];

export default function SalesNavigatorLicense({
  onBuyNow,
}: {
  onBuyNow?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <section id="sales-navigator-license" className="sn-license-section ">
      <div className="mx-auto w-full max-w-[var(--container-2xl)]">
        <motion.div
          className="sn-license-intro"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-4 inline-flex uppercase items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-ui text-xs font-bold tracking-wider text-content-secondary">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Extend your outreach
          </span>
          <h2>
            Sales Navigator.
            <span> Ready when you are.</span>
          </h2>
          <p>
            Add a LinkedIn Sales Navigator licence to your workflow. We activate
            it directly on your LinkedIn account.
          </p>
        </motion.div>

        <div className="sn-license-layout">
          <motion.div
            className="sn-license-card"
            initial={reduceMotion ? false : { opacity: 0, y: 32, rotateX: 3 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
          >
            <div className="sn-card-topline">
              <span className="sn-license-label">Sales Navigator Licence</span>
              <motion.span
                className="sn-status"
                animate={
                  reduceMotion ? undefined : { opacity: [0.65, 1, 0.65] }
                }
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="sn-status-dot" />
                Activation ready
              </motion.span>
            </div>

            <div className="sn-price-block">
              <div className="sn-price">
                <span>$</span>
                <motion.strong
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  40
                </motion.strong>
              </div>
              <p>₹4,000 · per licence</p>
            </div>

            <p className="sn-description">
              We will provide LinkedIn Sales Navigator subscription activated on
              your LinkedIn account with each licence valid for 28 days.
            </p>

            <div className="sn-how-box">
              <div className="sn-how-heading">
                <Sparkles size={16} />
                <strong>How it works?</strong>
              </div>
              <p>
                You share your Primary LinkedIn email, accept an activation
                link, and you're live. No password or login sharing, no annual
                commitment.
              </p>
            </div>

            <ul className="sn-feature-list">
              {licenseFeatures.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: reduceMotion ? 0 : 0.2 + index * 0.1,
                  }}
                >
                  <span className="sn-feature-check">
                    <Check size={12} strokeWidth={2.8} />
                  </span>
                  {feature}
                </motion.li>
              ))}
            </ul>

            <motion.button
              type="button"
              className="sn-buy-button"
              onClick={onBuyNow}
              whileHover={reduceMotion ? undefined : { scale: 1.015 }}
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
            >
              <span>Buy now</span>
              <ArrowUpRight size={17} />
            </motion.button>

            <div className={`sn-payment-methods ${hovered ? "is-active" : ""}`}>
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className={`sn-payment-method sn-payment-${method
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                >
                  {method === "PayPal" ? (
                    <strong className="sn-paypal-mark">P</strong>
                  ) : method === "Mastercard" ? (
                    <span className="sn-mastercard-mark">
                      <i />
                      <i />
                    </span>
                  ) : (
                    method
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="sn-integration"
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
          >
            <div className="sn-integration-heading">
              <span className="sn-eyebrow">Simple activation</span>
              <h3>Your account. Your licence. Your workflow.</h3>
              <p>
                A straightforward connection between your outreach platform and
                your LinkedIn account.
              </p>
            </div>

            <div className="sn-flow">
              <div className="sn-flow-node sn-flow-platform">
                <span className="sn-flow-icon">
                  <Sparkles size={20} />
                </span>
                <span>
                  <strong>GETYOURLEADS</strong>
                  <small>Your outreach platform</small>
                </span>
                <span className="sn-flow-ready">Ready</span>
              </div>

              <div className="sn-flow-connector">
                <span className="sn-flow-line" />
                <motion.span
                  className="sn-flow-pulse"
                  animate={
                    reduceMotion
                      ? undefined
                      : { y: [0, 42, 0], opacity: [0, 1, 0] }
                  }
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="sn-flow-connector-icon">
                  <Link2 size={15} />
                </span>
              </div>

              <div className="sn-flow-node sn-flow-license">
                <span className="sn-flow-icon">
                  <ShieldCheck size={20} />
                </span>
                <span>
                  <strong>Sales Navigator</strong>
                  <small>28-day licence</small>
                </span>
                <span className="sn-flow-ready">Included</span>
              </div>

              <div className="sn-flow-connector">
                <span className="sn-flow-line" />
                <motion.span
                  className="sn-flow-pulse"
                  animate={
                    reduceMotion
                      ? undefined
                      : { y: [0, 42, 0], opacity: [0, 1, 0] }
                  }
                  transition={{
                    duration: 2.5,
                    delay: 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="sn-flow-connector-icon">
                  <Mail size={15} />
                </span>
              </div>

              <div className="sn-flow-node sn-flow-linkedin">
                <span className="sn-flow-icon">
                  <Book size={20} />
                </span>
                <span>
                  <strong>Your LinkedIn account</strong>
                  <small>Activation via email link</small>
                </span>
                <span className="sn-flow-ready">Your account</span>
              </div>
            </div>

            <div className="sn-integration-note">
              <ShieldCheck size={17} />
              <p>
                <strong>No password sharing.</strong> You approve the activation
                through your own LinkedIn account.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
