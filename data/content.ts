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

export const CATEGORY_SECTION = {
  eyebrow: "What you can post",
  title: "Everyday help, from the people around you.",
  lead: "Small jobs that take an hour or two, the kind that are hard to fit into your own day.",
  items: [
    { icon: "ShoppingBag", title: "Errands", body: "Groceries, market runs, collecting dry cleaning or a parcel from the shop." },
    { icon: "Home", title: "Home help", body: "Watering plants, carrying furniture, or a hand while you are away." },
    { icon: "Truck", title: "Pickup & delivery", body: "Drop a parcel, deliver a cake, or collect something across town." },
    { icon: "Laptop", title: "Tech help", body: "Router setup, printer connections, or a quick device fix at home." },
    { icon: "Sparkles", title: "Something else", body: "If it is small, legal and useful, you can post it and see who helps." },
  ],
};

export const PREVIEW = {
  eyebrow: "Product preview",
  title: "A calm place to find work and track it.",
  lead: "See what you need to do next, what is held, and what is paid, all in one view.",
  bullets: [
    "Tasks sorted by distance, so help is close",
    "The held amount is always visible",
    "One clear next step on every task",
  ],
};

export const TRUST = {
  eyebrow: "Fair by design",
  title: "Clear rules that protect both sides.",
  lead: "Money and trust are the two things that break local marketplaces. These rules are built around both.",
  items: [
    { title: "Money held safely", body: "The amount is held when a task is posted and released only after the poster confirms the work." },
    { title: "Free to cancel early", body: "If nobody has accepted your task, you can cancel it and the held amount comes back to you." },
    { title: "Ratings after every task", body: "Both sides rate each other, so good work is recognised and new people can build trust." },
    { title: "A way to raise concerns", body: "If something goes wrong, you can raise a concern from the task page before any money is released." },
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

export const AUTH = {
  login: {
    title: "Welcome back",
    lead: "Log in to see tasks near you and manage the ones you posted.",
    cta: "Log in",
    switchText: "New to Maadhyam?",
    switchLink: { label: "Create an account", href: "/signup" },
  },
  signup: {
    title: "Create your account",
    lead: "Join Maadhyam to post tasks or pick them up near you.",
    cta: "Create account",
    switchText: "Already have an account?",
    switchLink: { label: "Log in", href: "/login" },
    roleLabel: "I want to",
    roles: [
      { value: "post", label: "Post tasks" },
      { value: "help", label: "Do tasks" },
      { value: "both", label: "Both" },
    ],
    passwordHint: "At least 8 characters.",
  },
  notLive:
    "Accounts are not live yet. This form does not save anything, and it will work once the backend is connected.",
  errors: {
    name: "Please enter your name.",
    email: "Enter a valid email address.",
    passwordRequired: "Enter your password.",
    passwordShort: "Use at least 8 characters.",
  },
};

export const FOOTER = {
  about:
    "Maadhyam is a local task marketplace. Post a task, let people nearby pick it up, and pay once the work is confirmed.",
  copyright: "© 2026 Maadhyam. All rights reserved.",
  links: NAV_LINKS,
  /* Same categories as the Browse page. Each one opens the task list. */
  categories: ["Errands", "Home help", "Pickup & delivery", "Tech help", "Other"],
  /* Parent company contact, as on the Rasim Labs site. Replace when Maadhyam gets its own support inbox. */
  contact: {
    email: "rasimlabs@zohomail.in",
    phone: "+91 91100 62950",
    phoneHref: "+919110062950",
  },
};
