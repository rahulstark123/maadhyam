import type { LucideIcon } from "lucide-react";
import {
  Clock,
  ListChecks,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Wallet,
} from "lucide-react";

/*
 * All editable copy lives here. Edit the text in this file and the page updates.
 * Copy is written to be honest: no invented users, ratings, or numbers.
 */

/** Parent company. Maadhyam is an initiative by Rasim Labs. */
export const PARENT_NAME = "Rasim Labs";
export const PARENT_URL = "https://rasimlabs.store";
export const PARENT_LOGO_PATH = "/rasim-labs-logo.svg";

export const SITE = {
  name: "Maadhyam",
  tagline: "Local work, done by people nearby.",
  description:
    "Maadhyam is a local task marketplace. Post a task you need help with, people nearby pick it up, and the doer gets paid once the work is confirmed.",
  url: "https://maadhyam.example",
  locale: "en_IN",
  keywords: ["local tasks", "gig work", "errands", "nearby jobs", "Maadhyam"],
};

export const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Who it's for", href: "#for-you" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

export const HERO = {
  eyebrow: "Local tasks, local people",
  status: "Launching soon",
  title: "Get things done with",
  accent: "people around you.",
  lead: "Post a task you need help with. Someone nearby picks it up, finishes it, and gets paid. Simple, local, and fair for everyone involved.",
  primaryCta: { label: "Get early access", href: "#waitlist" },
  secondaryCta: { label: "See how it works", href: "#how-it-works" },
  note: "Payments are held safely until the task is confirmed as done.",
  exampleLabel: "Example tasks",
  examples: [
    {
      title: "Pick up groceries from the market",
      category: "Errand",
      distance: "1.2 km away",
      time: "Today, 6 PM",
      amount: "₹250",
      status: "Open",
    },
    {
      title: "Help carry a small sofa to the 2nd floor",
      category: "Help at home",
      distance: "2.8 km away",
      time: "Sat, 10 AM",
      amount: "₹600",
      status: "Picked up",
    },
  ],
};

export const MEANING = {
  eyebrow: "What does Maadhyam mean?",
  title: "Maadhyam (माध्यम) means “medium” or “the link in between” in Hindi.",
  lead: "In everyday Hindi, maadhyam is the link between two sides. That is exactly what this app does: it sits between the person who needs a task done and the person nearby who can do it, so both get a fair deal.",
  points: [
    {
      label: "Medium",
      title: "A bridge between people",
      body: "Those who need work done and those who can do it, connected in one place.",
    },
    {
      label: "Middle ground",
      title: "A fair deal for both",
      body: "The price is set upfront, and payment is held until the task is confirmed as done.",
    },
    {
      label: "Local",
      title: "Help that is close by",
      body: "Tasks are shown to people in your area, so the connection stays with your neighbours.",
    },
  ],
};

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  title: "From posting to paid, in four steps.",
  steps: [
    {
      number: "01",
      title: "Post a task",
      body: "Describe what you need, add the place and time, and set the amount you will pay.",
    },
    {
      number: "02",
      title: "Nearby people see it",
      body: "Tasks show up for people in your area, so help is close by and easy to reach.",
    },
    {
      number: "03",
      title: "Someone picks it up",
      body: "A nearby person accepts the task and gets it done on the agreed time.",
    },
    {
      number: "04",
      title: "Get paid on completion",
      body: "Once you confirm the task is done, the amount is released to the person who did it.",
    },
  ],
};

export const AUDIENCE = {
  eyebrow: "Who it's for",
  title: "Built for both sides of every task.",
  cards: [
    {
      id: "posters",
      title: "I need help",
      body: "Post errands, chores, and small jobs without chasing people one by one.",
      points: [
        "Post a task in a few simple steps",
        "Set the price you are comfortable with",
        "Pay through the app, held until the work is done",
      ],
      cta: { label: "Post a task", href: "#waitlist" },
      featured: false,
    },
    {
      id: "doers",
      title: "I can help",
      body: "Earn from the time you have, doing work that is close to where you live.",
      points: [
        "Browse tasks near your location",
        "Pick the ones that fit your day",
        "Get paid for every task you complete",
      ],
      cta: { label: "Find work near you", href: "#waitlist" },
      featured: true,
    },
  ],
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export const FEATURES = {
  eyebrow: "Features",
  title: "Simple tools for local work.",
  items: [
    {
      icon: MapPin,
      title: "Nearby first",
      body: "Tasks are sorted by distance, so you spend less time travelling and more time working.",
    },
    {
      icon: Wallet,
      title: "Clear amounts",
      body: "The price is set upfront, before anyone accepts. No surprises at the end.",
    },
    {
      icon: ShieldCheck,
      title: "Payment held safely",
      body: "Money stays with the platform until the task is confirmed, so both sides are protected.",
    },
    {
      icon: ListChecks,
      title: "Clear task details",
      body: "Every task lists what to do, where, when, and what it pays before you accept.",
    },
    {
      icon: Clock,
      title: "Pick your time",
      body: "Choose tasks that fit around your day, not the other way round.",
    },
    {
      icon: MessageSquare,
      title: "Simple updates",
      body: "Keep both sides informed from the moment a task is accepted until it is finished.",
    },
  ] satisfies Feature[],
};

export const FAQ = {
  eyebrow: "FAQ",
  title: "Questions, answered plainly.",
  items: [
    {
      question: "Who can post a task?",
      answer:
        "Anyone who needs a small job done nearby. Describe the task in your own words, set a place and time, and add the amount you will pay.",
    },
    {
      question: "How does payment work?",
      answer:
        "When you post a task, the amount is held by Maadhyam. It is released to the person who completes the task after you confirm it is done.",
    },
    {
      question: "Who can pick up tasks?",
      answer:
        "Anyone near the task location who is available and interested. You choose which tasks you accept.",
    },
    {
      question: "What if something goes wrong?",
      answer:
        "You can raise a concern from the task page. Our team will look into it before any money is released.",
    },
    {
      question: "When does Maadhyam launch?",
      answer:
        "We are opening area by area. Join the waitlist and we will let you know when your area is open.",
    },
  ],
};

export const WAITLIST = {
  eyebrow: "Early access",
  title: "Be among the first people in your area.",
  lead: "Join the waitlist and tell us how you plan to use Maadhyam. We will reach out when your area opens.",
  roles: [
    { value: "post", label: "I need help" },
    { value: "help", label: "I can help" },
    { value: "both", label: "Both" },
  ],
  placeholder: "you@example.com",
  cta: "Join the waitlist",
  successTitle: "You are on the list.",
  successBody: "Thanks for joining. We will write to you when Maadhyam opens near you.",
};

export const FOOTER = {
  copyright: "© 2026 Maadhyam. All rights reserved.",
  links: NAV_LINKS,
};
