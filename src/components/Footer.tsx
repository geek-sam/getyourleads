import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  ChevronUp,
  ChevronRight,
} from "lucide-react";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "Sales Navigator", href: "#sales-navigator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "#contact" },
      { label: "Get started", href: "/signup" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help center", href: "/help" },
      { label: "FAQs", href: "/faq" },
      { label: "Documentation", href: "/docs" },
    ],
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "Linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "Instagram",
  },
  {
    label: "Twitter",
    href: "https://x.com/",
    icon: "Twitter",
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    // Connect this to your newsletter API or backend.
    setSubmitted(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-page">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand/10 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="section-container relative">
        {/* Main footer */}
        <div className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[1.35fr_2fr] lg:gap-20">
          {/* Brand and newsletter */}
          <div className="max-w-md">
            <a
              href="/"
              aria-label="GetYourLeads home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-lg font-bold text-content-inverse">
                G
              </span>
              <span className="text-xl font-bold tracking-tight text-content">
                GetYourLeads<span className="text-brand">.</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-content-secondary">
              Turn LinkedIn prospecting into a smarter, more streamlined
              process. Find the right people, start conversations, and create
              more opportunities.
            </p>

            {/* Newsletter */}
            <div className="mt-9">
              <h3 className="text-sm font-semibold text-content">
                Stay ahead of the conversation.
              </h3>

              <p className="mt-2 text-xs leading-6 text-content-muted">
                Get product updates, insights, and useful resources.
              </p>

              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex max-w-sm items-center gap-2 rounded-control border border-line bg-panel p-1.5 transition-colors focus-within:border-line-brand"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>

                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-content outline-none placeholder:text-content-muted"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-content-inverse transition-colors hover:bg-brand-hover"
                >
                  <ArrowUpRight size={18} />
                </button>
              </form>

              {submitted && (
                <p className="mt-3 text-xs text-accent" role="status">
                  Thanks for subscribing.
                </p>
              )}
            </div>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-6 text-sm font-semibold text-content">
                  {group.title}
                </h3>

                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-sm text-content-secondary transition-colors duration-200 hover:text-content"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={12}
                          className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Contact strip */}
        <div className="flex flex-col gap-6 border-y border-line py-7 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="mailto:hello@getyourleads.com"
              className="flex items-center gap-2 text-sm text-content-secondary transition-colors hover:text-content"
            >
              <Mail size={15} className="text-accent" />
              hello@getyourleads.com
            </a>

            <span className="flex items-center gap-2 text-sm text-content-secondary">
              <MapPin size={15} className="text-accent" />
              <span>Connect with us online</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-panel text-content-secondary transition-all duration-300 hover:-translate-y-1 hover:border-line-brand hover:bg-panel-hover hover:text-content"
              >
                {/* Add type  */}
                <ChevronRight size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-content-muted">
            © {new Date().getFullYear()} GetYourLeads. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="/privacy-policy"
              className="text-xs text-content-muted transition-colors hover:text-content"
            >
              Privacy Policy
            </a>

            <a
              href="/terms"
              className="text-xs text-content-muted transition-colors hover:text-content"
            >
              Terms of Service
            </a>

            <a
              href="/cookies"
              className="text-xs text-content-muted transition-colors hover:text-content"
            >
              Cookie Policy
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-panel text-content-secondary transition-all duration-300 hover:-translate-y-1 hover:border-line-brand hover:text-content"
            >
              <ChevronUp size={17} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
