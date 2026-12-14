import { distanceKm } from "@/lib/geo";
import type { CategoryId, Person, Profile, Task, TaskStatus, Transaction } from "@/lib/types";

type RawTask = Omit<Task, "lat" | "lng" | "distanceKm">;

/*
 * Mock data for the frontend-only stage. Every screen reads from here through the
 * functions at the bottom, so swapping in Prisma later only changes this file.
 * CURRENT_USER_ID is the signed-in person ("me") until auth is connected.
 */

export const CURRENT_USER_ID = "me";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "errand", label: "Errands" },
  { id: "home", label: "Home help" },
  { id: "delivery", label: "Pickup & delivery" },
  { id: "tech", label: "Tech help" },
  { id: "other", label: "Other" },
];

export const STATUS_META: Record<TaskStatus, { label: string; tone: "open" | "active" | "done" | "muted" }> = {
  open: { label: "Open", tone: "open" },
  accepted: { label: "In progress", tone: "active" },
  submitted: { label: "Waiting for confirmation", tone: "active" },
  completed: { label: "Completed", tone: "done" },
  cancelled: { label: "Cancelled", tone: "muted" },
};

/*
 * Each area has a location. In Prisma these become lat and lng columns on the task itself,
 * so this lookup is only a stand-in for the mock data.
 */
const AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  "Koramangala 5th Block": { lat: 12.9352, lng: 77.6245 },
  "HSR Layout Sector 2": { lat: 12.9116, lng: 77.6389 },
  "Indiranagar 100 Feet Road": { lat: 12.9719, lng: 77.6412 },
  "BTM Layout 2nd Stage": { lat: 12.9166, lng: 77.6101 },
  "Koramangala Forum Mall": { lat: 12.9347, lng: 77.611 },
  "Koramangala 4th Block": { lat: 12.933, lng: 77.627 },
  "Jayanagar 4th Block": { lat: 12.925, lng: 77.5938 },
};

/* The signed-in person's location. Distances are measured from here. */
export const CURRENT_LOCATION = { lat: 12.9352, lng: 77.6245, label: "Koramangala 5th Block" };

const people: Person[] = [
  { id: "me", name: "Aarav Sharma", area: "Koramangala, Bengaluru", rating: 4.8, completedTasks: 12 },
  { id: "p1", name: "Meera Iyer", area: "Indiranagar, Bengaluru", rating: 4.9, completedTasks: 31 },
  { id: "p2", name: "Rohit Verma", area: "HSR Layout, Bengaluru", rating: 4.6, completedTasks: 8 },
  { id: "p3", name: "Sana Khan", area: "Jayanagar, Bengaluru", rating: 5, completedTasks: 19 },
  { id: "p4", name: "Vikram Nair", area: "BTM Layout, Bengaluru", rating: 4.5, completedTasks: 5 },
];

const rawTasks: RawTask[] = [
  {
    id: "t1",
    title: "Pick up groceries from the market",
    description:
      "Need a 5 kg bag of rice, two litres of milk and fresh vegetables from the Koramangala market. I will share the list on the task chat once accepted.",
    category: "errand",
    area: "Koramangala 5th Block",
    scheduledAt: "2026-12-12T18:00:00+05:30",
    postedAt: "2026-12-11T09:30:00+05:30",
    amount: 250,
    status: "open",
    urgent: true,
    posterId: "p1",
    doerId: null,
  },
  {
    id: "t2",
    title: "Help carry a small sofa to the 2nd floor",
    description:
      "Sofa is about 2 metres long and lifts easily with two people. Building has a lift that is out of order, so stairs only.",
    category: "home",
    area: "HSR Layout Sector 2",
    scheduledAt: "2026-12-13T10:00:00+05:30",
    postedAt: "2026-12-10T16:10:00+05:30",
    amount: 600,
    status: "open",
    urgent: false,
    posterId: "p2",
    doerId: null,
  },
  {
    id: "t3",
    title: "Drop a parcel at the courier office",
    description: "A sealed box, about 3 kg. Courier office is on the main road, open until 8 PM.",
    category: "delivery",
    area: "Indiranagar 100 Feet Road",
    scheduledAt: "2026-12-11T19:00:00+05:30",
    postedAt: "2026-12-11T08:00:00+05:30",
    amount: 120,
    status: "open",
    urgent: true,
    posterId: "p3",
    doerId: null,
  },
  {
    id: "t4",
    title: "Set up a home Wi-Fi router",
    description: "New router is already bought. Need someone comfortable with basic router setup and a quick speed test.",
    category: "tech",
    area: "BTM Layout 2nd Stage",
    scheduledAt: "2026-12-14T15:00:00+05:30",
    postedAt: "2026-12-09T12:00:00+05:30",
    amount: 400,
    status: "open",
    urgent: false,
    posterId: "p4",
    doerId: null,
  },
  {
    id: "t5",
    title: "Collect dry cleaning and bring it home",
    description: "Pick up two shirts and one jacket from the cleaner near Forum Mall.",
    category: "errand",
    area: "Koramangala Forum Mall",
    scheduledAt: "2026-12-12T11:00:00+05:30",
    postedAt: "2026-12-11T07:45:00+05:30",
    amount: 180,
    status: "accepted",
    urgent: false,
    posterId: "me",
    doerId: "p2",
  },
  {
    id: "t6",
    title: "Water plants while I am away",
    description: "Balcony plants, twice this week. Keys will be with the security guard.",
    category: "home",
    area: "Koramangala 5th Block",
    scheduledAt: "2026-12-10T08:00:00+05:30",
    postedAt: "2026-12-08T10:00:00+05:30",
    amount: 200,
    status: "completed",
    urgent: false,
    posterId: "me",
    doerId: "p3",
  },
  {
    id: "t7",
    title: "Print and bind 40 pages",
    description: "Two copies, spiral bound. Soft copy will be shared on the task chat.",
    category: "other",
    area: "Koramangala 4th Block",
    scheduledAt: "2026-12-12T16:00:00+05:30",
    postedAt: "2026-12-11T10:20:00+05:30",
    amount: 150,
    status: "open",
    urgent: false,
    posterId: "me",
    doerId: null,
  },
  {
    id: "t9",
    title: "Carry groceries up to a 3rd floor flat",
    description: "Two bags of groceries from the supermarket, stairs only. Flat number will be shared once accepted.",
    category: "delivery",
    area: "Jayanagar 4th Block",
    scheduledAt: "2026-12-12T09:00:00+05:30",
    postedAt: "2026-12-11T06:30:00+05:30",
    amount: 300,
    status: "accepted",
    urgent: false,
    posterId: "p3",
    doerId: "me",
  },
  {
    id: "t8",
    title: "Deliver a birthday cake across town",
    description: "Cake box, handle carefully. Pickup from the bakery and drop at the given address.",
    category: "delivery",
    area: "Jayanagar 4th Block",
    scheduledAt: "2026-12-11T17:30:00+05:30",
    postedAt: "2026-12-11T11:00:00+05:30",
    amount: 350,
    status: "submitted",
    urgent: true,
    posterId: "me",
    doerId: "p1",
  },
];

const transactions: Transaction[] = [
  { id: "x1", type: "release", label: "Payment for Water plants while I am away", amount: 200, date: "2026-12-10T19:00:00+05:30", taskId: "t6" },
  { id: "x2", type: "credit", label: "Payment for Print and bind 40 pages", amount: 150, date: "2026-12-08T13:30:00+05:30", taskId: null },
  { id: "x3", type: "hold", label: "Held for Deliver a birthday cake across town", amount: 350, date: "2026-12-11T11:05:00+05:30", taskId: "t8" },
  { id: "x4", type: "withdrawal", label: "Withdrawn to bank account", amount: 100, date: "2026-12-05T10:00:00+05:30", taskId: null },
  { id: "x5", type: "credit", label: "Payment for Help with grocery list", amount: 180, date: "2026-11-28T14:20:00+05:30", taskId: null },
  { id: "x6", type: "release", label: "Payment for Lift a box to the terrace", amount: 320, date: "2026-12-01T17:45:00+05:30", taskId: null },
  { id: "x7", type: "release", label: "Payment for Collect a parcel from the post office", amount: 150, date: "2026-12-03T12:10:00+05:30", taskId: null },
  { id: "x8", type: "credit", label: "Payment for Print and laminate ID cards", amount: 90, date: "2026-12-04T09:30:00+05:30", taskId: null },
  { id: "x9", type: "release", label: "Payment for Help set up a home printer", amount: 400, date: "2026-12-06T18:00:00+05:30", taskId: null },
];

const profile: Profile = {
  ...people[0],
  email: "aarav@example.com",
  phone: "+91 98XXXXXX21",
  bio: "I help with errands and small home jobs near Koramangala on weekends.",
  skills: ["Errands", "Home help", "Pickup & delivery"],
  role: "both",
};

/* ---------- Read functions used by the screens ---------- */

export function getPerson(id: string): Person | undefined {
  return people.find((p) => p.id === id);
}

export function getTasks(): Task[] {
  return tasks;
}

/* Tasks with coordinates and a distance from CURRENT_LOCATION, computed from the coordinates. */
const tasks: Task[] = rawTasks.map((t) => {
  const at = AREA_COORDS[t.area] ?? CURRENT_LOCATION;
  return { ...t, lat: at.lat, lng: at.lng, distanceKm: distanceKm(CURRENT_LOCATION, at) };
});

export function getTask(id: string): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function getPostedTasks(userId: string = CURRENT_USER_ID): Task[] {
  return tasks.filter((t) => t.posterId === userId);
}

export function getAcceptedTasks(userId: string = CURRENT_USER_ID): Task[] {
  return tasks.filter((t) => t.doerId === userId);
}

export function getTransactions(): Transaction[] {
  return transactions;
}

export function getProfile(): Profile {
  return profile;
}
