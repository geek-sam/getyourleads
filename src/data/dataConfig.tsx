import {
  Search,
  MousePointerClick,
  ScanSearch,
  MessageSquareText,
  Inbox,
  Cloud,
  CalendarCheck,
  Activity,
  ChartNoAxesCombined,
} from "lucide-react";

export const features = [
  {
    id: "sourcing",
    number: "01",
    title: "Multi-source sourcing",
    description:
      "Build target lists straight from LinkedIn filters, keyword search, or a CSV/spreadsheet import.",
    icon: Search,
    tag: "Find the right people",
    banner: "/images/feature-01.webp",
  },
  {
    id: "engagement",
    number: "02",
    title: "Engagement-based scraping",
    description:
      "Pull clean lead lists directly from post interactions — who liked or commented, and what they said.",
    icon: MousePointerClick,
    tag: "Turn engagement into leads",
    banner: "/images/feature-02.webp",
  },
  {
    id: "scanning",
    number: "03",
    title: "Contextual profile scanning",
    description:
      "The AI reads job history and company background to write a tailored opening pitch and follow-ups.",
    icon: ScanSearch,
    tag: "Personalized conversations",
    banner: "/images/feature-03.webp",
  },
  {
    id: "replies",
    number: "04",
    title: "End-to-end reply handling",
    description:
      "Most tools stop the moment a prospect replies. Our AI agents, trained on your own pitch, keep going.",
    icon: MessageSquareText,
    tag: "Conversations that continue",
    banner: "/images/feature-04.webp",
  },
  {
    id: "inbox",
    number: "05",
    title: "Unified inbox",
    description:
      "Every conversation across every LinkedIn account you run, in one place — no swapping tabs or logins.",
    icon: Inbox,
    tag: "Everything in one place",
    banner: "/images/feature-05.webp",
  },
  {
    id: "cloud",
    number: "06",
    title: "Cloud-based operations",
    description:
      "Runs through cloud automation, not a browser extension — meaningfully safer against LinkedIn bans.",
    icon: Cloud,
    tag: "Always-on infrastructure",
    banner: "/images/feature-06.webp",
  },
  {
    id: "booking",
    number: "07",
    title: "Automated meeting booking",
    description:
      "Qualified leads get funneled straight into your synced calendar — zero-touch pipeline generation.",
    icon: CalendarCheck,
    tag: "From reply to meeting",
    banner: "/images/feature-07.webp",
  },
  {
    id: "throttling",
    number: "08",
    title: "Human-mimicking throttling",
    description:
      "Alternates profiles and paces out messaging rates to stay within LinkedIn's anti-spam limits.",
    icon: Activity,
    tag: "Controlled activity",
    banner: "/images/feature-08.webp",
  },
  {
    id: "analytics",
    number: "09",
    title: "Real-time performance analytics",
    description:
      "A clean dashboard tracking live execution: connection sends, acceptance rate, and reply rate.",
    icon: ChartNoAxesCombined,
    tag: "Know what's working",
    banner: "/images/feature-09.webp",
  },
];
