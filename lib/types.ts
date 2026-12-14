/* Core domain types. Shared by the UI now and by the Prisma models later. */

export type TaskStatus = "open" | "accepted" | "submitted" | "completed" | "cancelled";

export type CategoryId = "errand" | "home" | "delivery" | "tech" | "other";

export type Person = {
  id: string;
  name: string;
  area: string;
  rating: number; // 0 to 5
  completedTasks: number;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  area: string;
  lat: number;
  lng: number;
  distanceKm: number; // from the signed-in person's location
  scheduledAt: string; // ISO 8601 with offset
  postedAt: string; // ISO 8601 with offset
  amount: number; // in rupees, held in escrow while the task is open
  status: TaskStatus;
  urgent: boolean;
  posterId: string;
  doerId: string | null;
};

export type TransactionType = "hold" | "release" | "credit" | "withdrawal";

export type Transaction = {
  id: string;
  type: TransactionType;
  label: string;
  amount: number;
  date: string; // ISO 8601 with offset
  taskId: string | null;
};

export type Profile = Person & {
  email: string;
  phone: string;
  bio: string;
  skills: string[];
  role: "post" | "help" | "both";
};
