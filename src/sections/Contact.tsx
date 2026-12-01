import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Clock3, Phone } from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91-8618549338",
    href: "mailto:YOUR_EMAIL_ADDRESS",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "srinivasan@getyourleads.biz",
    href: "mailto:YOUR_EMAIL_ADDRESS",
  },
  {
    icon: MessageCircle,
    label: "Sales enquiries",
    value: "Let's discuss your goals",
    href: "mailto:YOUR_EMAIL_ADDRESS",
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-page-secondary py-section"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-brand/10 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-accent/10 blur-[130px]" />
      </div>

      <div className="section-container relative">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-content-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Contact us
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-content sm:text-4xl lg:text-5xl">
            Let's make your next{" "}
            <span className="text-gradient">growth move.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-content-secondary">
            Have questions about GetYourLeads or want to explore how it can
            support your outreach strategy? Tell us what you're working on.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Left: Contact information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between rounded-section border border-line bg-panel p-7 sm:p-9 lg:p-10"
          >
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-content">
                Start a conversation.
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-content-secondary">
                Whether you're exploring the platform, need help getting
                started, or have a specific business requirement, our team is
                here to help.
              </p>

              <div className="mt-10 space-y-7">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;

                  return (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="group flex items-start gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-panel-elevated text-accent transition-colors group-hover:border-line-brand">
                        <Icon size={19} />
                      </span>

                      <span className="min-w-0">
                        <span className="block text-xs text-content-muted">
                          {detail.label}
                        </span>
                        <span className="mt-1 flex items-center gap-2 text-sm font-medium text-content transition-colors group-hover:text-brand">
                          {detail.value}
                          <ArrowUpRight
                            size={14}
                            className="opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                          />
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Response information */}
            <div className="mt-12 rounded-card border border-line bg-page/70 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Clock3 size={18} />
                </span>

                <div>
                  <p className="text-sm font-semibold text-content">
                    We're ready to hear from you
                  </p>
                  <p className="mt-1 text-xs text-content-muted">
                    Send us your enquiry anytime.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-line pt-6">
              <p className="text-xs text-content-muted">
                Follow us for updates
              </p>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GetYourLeads on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-page text-content-secondary transition-all hover:border-line-brand hover:text-content"
              >
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-section border border-line bg-panel p-7 shadow-card sm:p-9 lg:p-10"
          >
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-content">
                Send us your enquiry
              </h3>
              <p className="mt-2 text-sm text-content-secondary">
                Fill in the details below and we'll get back to you.
              </p>
            </div>

            <form
              action="YOUR_FORM_ENDPOINT"
              method="POST"
              className="space-y-6"
            >
              {/* Name and email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-content"
                  >
                    Full name <span className="text-brand">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full rounded-control border border-line bg-page px-4 py-3.5 text-sm text-content outline-none transition-colors placeholder:text-content-muted focus:border-line-brand focus:ring-2 focus:ring-brand/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-content"
                  >
                    Work email <span className="text-brand">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="w-full rounded-control border border-line bg-page px-4 py-3.5 text-sm text-content outline-none transition-colors placeholder:text-content-muted focus:border-line-brand focus:ring-2 focus:ring-brand/10"
                  />
                </div>
              </div>

              {/* Company and enquiry type */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-2 block text-sm font-medium text-content"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    placeholder="Your company"
                    className="w-full rounded-control border border-line bg-page px-4 py-3.5 text-sm text-content outline-none transition-colors placeholder:text-content-muted focus:border-line-brand focus:ring-2 focus:ring-brand/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-enquiry"
                    className="mb-2 block text-sm font-medium text-content"
                  >
                    I'm interested in
                  </label>
                  <select
                    id="contact-enquiry"
                    name="enquiry_type"
                    defaultValue=""
                    className="w-full appearance-none rounded-control border border-line bg-page px-4 py-3.5 text-sm text-content outline-none transition-colors focus:border-line-brand focus:ring-2 focus:ring-brand/10"
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="product-demo">Product demonstration</option>
                    <option value="pricing">Plans and pricing</option>
                    <option value="sales">Sales enquiry</option>
                    <option value="support">Technical support</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Something else</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-content"
                >
                  Your message <span className="text-brand">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us a little about your goals and what you need..."
                  className="w-full resize-y rounded-control border border-line bg-page px-4 py-3.5 text-sm leading-6 text-content outline-none transition-colors placeholder:text-content-muted focus:border-line-brand focus:ring-2 focus:ring-brand/10"
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-content-muted">
                  By submitting, you agree to be contacted about your enquiry.
                </p>

                <button
                  type="submit"
                  className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-control bg-brand px-7 py-4 text-sm font-semibold text-content-inverse shadow-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand-hover"
                >
                  Send enquiry
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
