import { motion, useReducedMotion } from "framer-motion";

import {
  Search,
  Inbox,
  Cloud,
  CalendarCheck,
  Activity,
  Check,
  Sparkles,
  MoreHorizontal,
  Book,
} from "lucide-react";

const FeatureDemo = ({ id }: { id: string }) => {
  const reducedMotion = useReducedMotion();

  const transition = reducedMotion
    ? { duration: 0 }
    : {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      };

  const reveal = {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition,
  };

  const people = [
    { name: "Sarah Mitchell", role: "Marketing Director", initials: "SM" },
    { name: "Alex Morgan", role: "Growth Lead", initials: "AM" },
    { name: "James Wilson", role: "Founder", initials: "JW" },
  ];

  const profiles = [
    { name: "Sarah Mitchell", role: "Marketing Director", initials: "SM" },
    { name: "Alex Morgan", role: "Growth Lead", initials: "AM" },
  ];

  switch (id) {
    case "sourcing":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <div className="flex items-center gap-2">
                <Search size={15} />
                <span>Lead discovery</span>
              </div>
              <span className="demo-live-dot" />
            </div>

            <div className="demo-search-input">
              <Search size={14} />
              <span>Marketing leaders · SaaS · USA</span>
              <span className="demo-filter-count">3 filters</span>
            </div>

            <div className="grid grid-cols-3 gap-2 px-4">
              {["LinkedIn", "Keywords", "CSV Import"].map((source, i) => (
                <motion.div
                  key={source}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition, delay: i * 0.15 }}
                  className="demo-source"
                >
                  <span className="demo-source-icon">
                    {i === 0 ? (
                      <Book size={16} />
                    ) : i === 1 ? (
                      <Search size={16} />
                    ) : (
                      <MoreHorizontal size={16} />
                    )}
                  </span>
                  <span>{source}</span>
                  <Check size={13} className="text-positive" />
                </motion.div>
              ))}
            </div>

            <div className="demo-result-heading">
              <span>Matching prospects</span>
              <span>150 found</span>
            </div>

            {people.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 0.35 + i * 0.15 }}
                className="demo-person-row"
              >
                <span className="demo-avatar">{person.initials}</span>
                <span className="min-w-0 flex-1">
                  <strong>{person.name}</strong>
                  <small>{person.role}</small>
                </span>
                <Check size={15} className="text-positive" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      );

    case "engagement":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Post engagement</span>
              <span className="demo-status">Scanning</span>
            </div>

            <div className="demo-post">
              <div className="flex items-center gap-2">
                <span className="demo-avatar">JD</span>
                <div>
                  <strong>John Davis</strong>
                  <small>Founder · 2h ago</small>
                </div>
              </div>
              <p>
                The future of B2B growth is building relationships, not sending
                more cold messages.
              </p>
              <div className="flex items-center justify-between text-xs text-content-secondary">
                <span>124 reactions</span>
                <span>38 comments</span>
              </div>
            </div>

            <div className="demo-result-heading">
              <span>Extracted prospects</span>
              <span>3 leads</span>
            </div>

            {profiles.map((person, i) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 0.3 + i * 0.2 }}
                className="demo-person-row"
              >
                <span className="demo-avatar">{person.initials}</span>
                <span className="min-w-0 flex-1">
                  <strong>{person.name}</strong>
                  <small>Engaged with post</small>
                </span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...transition, delay: 0.6 + i * 0.2 }}
                  className="demo-added"
                >
                  <Check size={12} /> Added
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      );

    case "scanning":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>AI profile intelligence</span>
              <Sparkles size={15} className="text-brand" />
            </div>

            <div className="demo-profile">
              <span className="demo-avatar demo-avatar-large">SM</span>
              <div>
                <strong>Sarah Mitchell</strong>
                <small>Marketing Director · Acme Inc.</small>
                <span className="demo-profile-tag">Profile analyzed</span>
              </div>
            </div>

            <div className="demo-scan-content">
              <span className="demo-mini-label">PROFILE INSIGHTS</span>
              <motion.div
                className="demo-highlight-line"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ ...transition, delay: 0.3 }}
              />
              <p>
                8+ years in B2B marketing and recently expanded the company's
                growth team.
              </p>
              <span className="demo-mini-label">AI-GENERATED OPENING</span>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...transition, delay: 0.65 }}
                className="demo-ai-message"
              >
                "Saw your recent team expansion at Acme. Curious how you're
                approaching outbound growth..."
              </motion.div>
            </div>
          </motion.div>
        </div>
      );

    case "replies":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>AI conversation assistant</span>
              <span className="demo-live-dot" />
            </div>

            <div className="demo-chat">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 0.15 }}
                className="demo-chat-bubble incoming"
              >
                This sounds interesting. How does it work?
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 0.65 }}
                className="demo-chat-bubble outgoing"
              >
                Happy to explain! We help teams automate personalized outreach
                while keeping conversations relevant.
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: 1.2 }}
                className="demo-chat-bubble incoming"
              >
                Great. Can we schedule a quick call?
              </motion.div>
            </div>

            <div className="demo-ai-status">
              <Sparkles size={14} />
              AI agent handling conversation
            </div>
          </motion.div>
        </div>
      );

    case "inbox":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Unified inbox</span>
              <span className="demo-filter-count">All accounts</span>
            </div>

            {[
              {
                name: "Sarah Mitchell",
                message: "Let's discuss this further.",
                initials: "SM",
                time: "Now",
              },
              {
                name: "Alex Morgan",
                message: "Thanks for reaching out!",
                initials: "AM",
                time: "2m",
              },
              {
                name: "James Wilson",
                message: "Could you share more details?",
                initials: "JW",
                time: "5m",
              },
            ].map((message, i) => (
              <motion.div
                key={message.name}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ ...transition, delay: i * 0.22 }}
                className="demo-inbox-row"
              >
                <span className="demo-avatar">{message.initials}</span>
                <div className="min-w-0 flex-1">
                  <strong>{message.name}</strong>
                  <small>{message.message}</small>
                </div>
                <span className="demo-inbox-time">{message.time}</span>
              </motion.div>
            ))}

            <div className="demo-inbox-footer">
              <Inbox size={14} />3 conversations across 2 accounts
            </div>
          </motion.div>
        </div>
      );

    case "cloud":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Cloud operations</span>
              <span className="demo-status">Live</span>
            </div>

            <div className="demo-cloud-visual">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={transition}
                className="demo-cloud-icon"
              >
                <Cloud size={42} strokeWidth={1.4} />
                <motion.span
                  className="demo-cloud-check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...transition, delay: 0.45 }}
                >
                  <Check size={13} />
                </motion.span>
              </motion.div>
              <strong>Cloud instance active</strong>
              <small>Automation running remotely</small>
            </div>

            <div className="demo-operation-row">
              <span>Browser extension</span>
              <span className="demo-disabled">Not required</span>
            </div>
            <div className="demo-operation-row">
              <span>Cloud automation</span>
              <span className="demo-enabled">
                <span className="demo-live-dot" /> Active
              </span>
            </div>
          </motion.div>
        </div>
      );

    case "booking":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Meeting scheduler</span>
              <CalendarCheck size={16} className="text-brand" />
            </div>

            <div className="demo-calendar">
              <div className="demo-calendar-heading">
                <strong>November 2026</strong>
                <span>Available slots</span>
              </div>
              <div className="demo-calendar-grid">
                {Array.from({ length: 14 }, (_, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ ...transition, delay: i * 0.035 }}
                    className={`demo-calendar-day ${i === 9 ? "selected" : ""}`}
                  >
                    {i + 1}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="demo-time-slots">
              {["10:00 AM", "11:30 AM", "02:00 PM"].map((time, i) => (
                <motion.div
                  key={time}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition, delay: 0.4 + i * 0.15 }}
                  className={`demo-time-slot ${i === 1 ? "selected" : ""}`}
                >
                  {time}
                  {i === 1 && <Check size={13} />}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 0.9 }}
              className="demo-booking-success"
            >
              <Check size={14} /> Meeting slot selected
            </motion.div>
          </motion.div>
        </div>
      );

    case "throttling":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Activity management</span>
              <Activity size={16} className="text-brand" />
            </div>

            <div className="demo-throttle-main">
              <div>
                <span className="demo-mini-label">ACTIVITY PACE</span>
                <strong className="demo-throttle-number">Controlled</strong>
              </div>
              <span className="demo-status">Within configured limits</span>
            </div>

            <div className="demo-activity-bars">
              {[35, 60, 42, 75, 50, 65, 30, 55, 43, 70, 40, 58].map(
                (height, i) => (
                  <motion.span
                    key={i}
                    initial={{ height: "4%" }}
                    animate={{ height: `${height}%` }}
                    transition={{
                      ...transition,
                      delay: 0.1 + i * 0.045,
                    }}
                  />
                ),
              )}
            </div>

            <div className="demo-operation-row">
              <span>Profile rotation</span>
              <span className="demo-enabled">
                <Check size={13} /> Enabled
              </span>
            </div>
            <div className="demo-operation-row">
              <span>Rate pacing</span>
              <span className="demo-enabled">
                <Check size={13} /> Enabled
              </span>
            </div>
          </motion.div>
        </div>
      );

    case "analytics":
      return (
        <div className="feature-demo-content">
          <motion.div {...reveal} className="demo-window">
            <div className="demo-window-header">
              <span>Campaign performance</span>
              <span className="demo-status">Live analytics</span>
            </div>

            <div className="demo-analytics-stats">
              {[
                { label: "Sent", value: "1,240", change: "+12%" },
                { label: "Accepted", value: "68%", change: "+8%" },
                { label: "Replies", value: "32%", change: "+5%" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition, delay: i * 0.15 }}
                  className="demo-analytics-stat"
                >
                  <small>{stat.label}</small>
                  <strong>{stat.value}</strong>
                  <span>{stat.change}</span>
                </motion.div>
              ))}
            </div>

            <div className="demo-chart">
              <div className="demo-chart-label">
                <span>Engagement overview</span>
                <span>Last 7 days</span>
              </div>

              <svg
                viewBox="0 0 440 125"
                className="w-full overflow-visible"
                fill="none"
                role="img"
                aria-label="Illustrative campaign engagement trend"
              >
                {[25, 55, 85, 115].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="440"
                    y1={y}
                    y2={y}
                    className="demo-chart-grid"
                  />
                ))}

                <motion.path
                  d="M0 100 C40 90 50 85 85 88 S135 65 160 70 S210 55 235 58 S285 32 310 40 S370 15 440 10"
                  className="demo-chart-line"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              </svg>
            </div>
          </motion.div>
        </div>
      );

    default:
      return null;
  }
};

export default FeatureDemo;
