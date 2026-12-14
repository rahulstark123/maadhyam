/*
 * Mock data for the community features: messages, notifications, reviews, verification, help, referrals and settings.
 * Each shape maps to a Prisma model later (Conversation, Message, Notification, Review, Verification, ...).
 */

import { CURRENT_USER_ID } from "@/lib/mock-data";

export type NotificationKind = "task" | "payment" | "message" | "review" | "system";

export type AppNotification = {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  at: string; // ISO 8601 with offset
  read: boolean;
  href: string;
};

export const NOTIFICATIONS: AppNotification[] = [
  {
    id: "n1",
    kind: "message",
    title: "New message from Rohit Verma",
    body: "On my way to the market. I will share the bill once I am done.",
    at: "2026-12-11T09:40:00+05:30",
    read: false,
    href: "/messages/c1",
  },
  {
    id: "n2",
    kind: "task",
    title: "Your sofa job is waiting for confirmation",
    body: "Meera marked the task as done. Confirm to release the payment.",
    at: "2026-12-11T08:15:00+05:30",
    read: false,
    href: "/tasks/t8",
  },
  {
    id: "n3",
    kind: "review",
    title: "You received a 5-star review",
    body: "Sana Khan rated you 5 stars for the Wi-Fi router setup.",
    at: "2026-12-10T19:02:00+05:30",
    read: false,
    href: "/people/me",
  },
  {
    id: "n4",
    kind: "payment",
    title: "₹150 was released to your wallet",
    body: "Payment for the completed task has moved to your available balance.",
    at: "2026-12-10T11:30:00+05:30",
    read: true,
    href: "/wallet",
  },
  {
    id: "n5",
    kind: "task",
    title: "New task near you",
    body: "Pick up a parcel from the post office, Koramangala. Pays ₹180.",
    at: "2026-12-09T16:20:00+05:30",
    read: true,
    href: "/tasks",
  },
  {
    id: "n6",
    kind: "system",
    title: "Finish verifying your account",
    body: "Upload your government ID to unlock higher task amounts.",
    at: "2026-12-08T10:00:00+05:30",
    read: true,
    href: "/verify",
  },
];

export type ChatMessage = {
  id: string;
  from: string; // "me" or a person id
  text: string;
  at: string;
};

export type Conversation = {
  id: string;
  taskId: string;
  withId: string; // the other person
  messages: ChatMessage[];
};

export const CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    taskId: "t5",
    withId: "p2",
    messages: [
      { id: "m1", from: "p2", text: "Hi, I accepted the groceries task. I will reach the market by 6 PM.", at: "2026-12-11T09:20:00+05:30" },
      { id: "m2", from: CURRENT_USER_ID, text: "Great, thanks. The list is in the task description. Share the bill photo after shopping.", at: "2026-12-11T09:24:00+05:30" },
      { id: "m3", from: "p2", text: "On my way to the market. I will share the bill once I am done.", at: "2026-12-11T09:40:00+05:30" },
    ],
  },
  {
    id: "c2",
    taskId: "t8",
    withId: "p1",
    messages: [
      { id: "m4", from: "p1", text: "Sofa is delivered to the 2nd floor. I have uploaded the photos on the task.", at: "2026-12-11T08:05:00+05:30" },
      { id: "m5", from: CURRENT_USER_ID, text: "Thanks, checking them now.", at: "2026-12-11T08:12:00+05:30" },
    ],
  },
  {
    id: "c3",
    taskId: "t9",
    withId: "p3",
    messages: [
      { id: "m6", from: "p3", text: "Can you come by 3 PM instead of 2 PM?", at: "2026-12-10T18:30:00+05:30" },
    ],
  },
];

export type Review = {
  id: string;
  subjectId: string; // who was reviewed
  authorId: string;
  rating: number; // 1 to 5
  text: string;
  date: string; // ISO 8601 with offset
};

export const REVIEWS: Review[] = [
  { id: "r1", subjectId: "p1", authorId: CURRENT_USER_ID, rating: 5, text: "Arrived on time and took great care of the parcel.", date: "2026-12-06T12:00:00+05:30" },
  { id: "r2", subjectId: "p1", authorId: "p3", rating: 5, text: "Quick, polite and sent a photo of every step.", date: "2026-12-02T10:00:00+05:30" },
  { id: "r3", subjectId: "p2", authorId: CURRENT_USER_ID, rating: 4, text: "Good communication. Took a little longer than planned.", date: "2026-11-28T17:00:00+05:30" },
  { id: "r4", subjectId: CURRENT_USER_ID, authorId: "p3", rating: 5, text: "Set up the router in under half an hour. Very patient.", date: "2026-12-10T19:00:00+05:30" },
  { id: "r5", subjectId: CURRENT_USER_ID, authorId: "p2", rating: 5, text: "Clear instructions and paid on time.", date: "2026-12-04T11:00:00+05:30" },
];

export type VerificationStep = {
  key: string;
  label: string;
  body: string;
  status: "verified" | "pending" | "todo";
  weight: number; // how much this adds to the trust score
};

export const VERIFICATION_STEPS: VerificationStep[] = [
  { key: "email", label: "Email address", body: "Confirmed by a one-time link.", status: "verified", weight: 10 },
  { key: "phone", label: "Phone number", body: "Confirmed with a one-time code.", status: "verified", weight: 15 },
  { key: "id", label: "Government ID", body: "Aadhaar, passport or driving licence. Name and photo must match.", status: "pending", weight: 35 },
  { key: "payout", label: "Payout account", body: "Link a UPI ID or bank account to receive earnings.", status: "todo", weight: 20 },
  { key: "background", label: "Background check", body: "Optional. Adds a badge that helpers and posters can see.", status: "todo", weight: 20 },
];

export const HELP_TOPICS = [
  {
    id: "payments",
    title: "Payments and escrow",
    items: [
      { q: "When is my money released?", a: "The amount is held when you post a task. It is released to the helper after you confirm the work is done." },
      { q: "What if I cancel a task?", a: "If nobody has accepted it yet, the full held amount comes back to you." },
      { q: "How do I withdraw my earnings?", a: "Link a payout account in Verify, then withdraw from your wallet. Withdrawals take 1 to 2 working days." },
    ],
  },
  {
    id: "posting",
    title: "Posting tasks",
    items: [
      { q: "How do I set a fair amount?", a: "Look at similar tasks in Browse. Urgent tasks and tasks that need a trip usually pay more." },
      { q: "Can I edit a task after posting?", a: "You can edit the description and time until someone accepts it." },
    ],
  },
  {
    id: "doing",
    title: "Doing tasks",
    items: [
      { q: "How do I accept a task?", a: "Open a task near you and press Accept. You can message the poster before you start." },
      { q: "What if the poster does not confirm?", a: "Raise a concern from the task page. Our team reviews it before any money is released." },
    ],
  },
  {
    id: "safety",
    title: "Safety and trust",
    items: [
      { q: "How are helpers verified?", a: "Helpers confirm their phone and ID. Optional background checks add a visible badge." },
      { q: "What should I do in an emergency?", a: "Call local emergency services first. Then use Share trip to send your location to a trusted contact." },
    ],
  },
  {
    id: "account",
    title: "Account and privacy",
    items: [
      { q: "Can I download my data?", a: "Yes. Settings lets you request a copy of your data, and you can delete your account at any time." },
    ],
  },
];

export const REFERRAL = {
  code: "MAADHYAM-ME24",
  reward: 100,
  invited: 3,
  earned: 300,
};

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "bn", label: "বাংলা" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
  { code: "ar", label: "العربية" },
];

export const CURRENCIES = [
  { code: "INR", label: "Indian rupee", symbol: "₹" },
  { code: "USD", label: "US dollar", symbol: "$" },
  { code: "GBP", label: "British pound", symbol: "£" },
  { code: "EUR", label: "Euro", symbol: "€" },
  { code: "AED", label: "UAE dirham", symbol: "د.إ" },
];
