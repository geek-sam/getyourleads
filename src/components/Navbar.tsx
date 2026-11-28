import { useEffect, useState } from "react";

const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Active section detection
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length) {
          setActiveLink(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <header
        className={`
          fixed inset-x-0 top-0 z-[var(--z-navbar)]
          transition-all duration-500
          ${
            isScrolled
              ? "border-b border-line bg-page/85 shadow-md backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }
        `}
      >
        <nav
          className={`
            section-container
            flex items-center justify-between
            transition-all duration-500
            ${
              isScrolled
                ? "h-[var(--navbar-height-scrolled)]"
                : "h-[var(--navbar-height)]"
            }
          `}
          aria-label="Main navigation"
        >
          {/* Logo */}
          <a
            href="/"
            onClick={closeMenu}
            className="
              group relative z-20
              flex shrink-0 items-center gap-1
              outline-none
            "
            aria-label="GetYourLeads Home"
          >
            <span
              className="
                text-xl font-extrabold tracking-[-0.07em]
                text-brand
                transition-transform duration-300
                group-hover:scale-[1.03]
              "
            >
              //
            </span>

            <span
              className="
                text-[13px] font-extrabold
                tracking-[-0.055em]
                text-content
              "
            >
              GETYOURLEADS
            </span>

            <span
              className="
                absolute -bottom-1 left-0
                h-px w-0 bg-brand
                transition-all duration-300
                group-hover:w-full
              "
            />
          </a>

          {/* Desktop Navigation */}
          <div
            className="
            hidden items-center gap-10
            md:flex
          "
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`
                  group relative py-2
                  text-sm font-medium
                  transition-colors duration-300
                  hover:text-content
                  ${
                    activeLink === link.href
                      ? "text-content"
                      : "text-content-secondary"
                  }
                `}
              >
                {link.label}

                <span
                  className={`
                    absolute -bottom-0.5 left-0
                    h-[2px] rounded-full bg-brand
                    transition-all duration-300
                    ${
                      activeLink === link.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div
            className="
            hidden items-center gap-5
            md:flex
          "
          >
            <a
              href="/login"
              className="
                text-sm font-medium
                text-content-secondary
                transition-colors duration-300
                hover:text-content
              "
            >
              Sign In
            </a>

            <a
              href="/signup"
              className="
                group relative overflow-hidden
                rounded-full
                bg-content text-content-inverse
                px-6 py-2.5
                text-sm font-semibold
                transition-all duration-300
                hover:-translate-y-0.5
                hover:shadow-brand
                active:scale-[0.97]
              "
            >
              <span className="relative z-10">Sign Up</span>

              <span
                className="
                absolute inset-0
                -translate-x-full
                bg-brand
                transition-transform duration-500
                group-hover:translate-x-0
              "
              />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="
              relative z-20
              flex h-11 w-11
              items-center justify-center
              rounded-full border border-line
              bg-panel text-content
              transition-all duration-300
              hover:border-line-strong
              md:hidden
            "
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="relative flex h-4 w-5 flex-col justify-center">
              <span
                className={`
                  absolute h-[1.5px] w-5 bg-current
                  transition-all duration-300
                  ${
                    isMenuOpen
                      ? "translate-y-0 rotate-45"
                      : "-translate-y-[5px]"
                  }
                `}
              />

              <span
                className={`
                  absolute h-[1.5px] w-5 bg-current
                  transition-all duration-300
                  ${
                    isMenuOpen
                      ? "translate-y-0 -rotate-45"
                      : "translate-y-[5px]"
                  }
                `}
              />
            </span>
          </button>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
        className={`
          fixed inset-0 z-[calc(var(--z-navbar)-1)]
          bg-page/95 backdrop-blur-2xl
          transition-all duration-500
          md:hidden
          ${
            isMenuOpen
              ? "visible opacity-100"
              : "invisible opacity-0 pointer-events-none"
          }
        `}
      >
        <div
          className="
          section-container
          flex min-h-full flex-col
          justify-center
          pb-12 pt-24
        "
        >
          {/* Mobile Links */}
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={closeMenu}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 80}ms` : "0ms",
                }}
                className={`
                  flex items-center justify-between
                  border-b border-line
                  py-5
                  text-3xl font-semibold
                  tracking-tight
                  text-content
                  transition-all duration-500
                  ${
                    isMenuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }
                `}
              >
                {link.label}

                <span
                  className="
                  text-brand text-xl
                  transition-transform duration-300
                  group-hover:translate-x-2
                "
                >
                  ↗
                </span>
              </a>
            ))}
          </div>

          {/* Mobile Actions */}
          <div
            className={`
            mt-10 flex flex-col gap-4
            transition-all duration-500
            ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }
            `}
          >
            <a
              href="/login"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="
                rounded-full border border-line
                px-6 py-4 text-center
                text-sm font-semibold
                text-content
              "
            >
              Sign In
            </a>

            <a
              href="/signup"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="
                rounded-full bg-brand
                px-6 py-4 text-center
                text-sm font-semibold text-white
                transition-all duration-300
                hover:bg-brand-hover
              "
            >
              Get Started
            </a>
          </div>

          <p
            className="
            mt-auto pt-12
            text-xs text-content-muted
          "
          >
            Intelligent LinkedIn outreach.
            <br />
            Built for better conversations.
          </p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
