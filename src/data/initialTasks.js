export const DEFAULT_DUE_DATE = "2026-08-28";

export const PRIORITIES = ["High", "Medium", "Low"];
export const CATEGORIES = ["Academic", "Personal"];
export const STATUSES = ["Raised", "Pending", "Closed"];

export function formatRaisedDateTime(dateInput = new Date()) {
  const dateObj = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(dateObj.getTime())) {
    return String(dateInput);
  }
  return dateObj.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDueDate(dueDateStr) {
  if (!dueDateStr) return "28 Aug 2026";
  const parsed = new Date(`${dueDateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return dueDateStr;
  }
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export const INITIAL_TASKS = [
  {
    id: "task-1",
    header: "Complete React Router Assignment",
    description:
      "Implement nested routes, dynamic task detail pages, filtering, and protected routing.",
    priority: "High",
    category: "Academic",
    raisedAt: "12 Dec 2026, 06:00 am",
    dueDate: DEFAULT_DUE_DATE,
    status: "Pending",
  },
  {
    id: "task-2",
    header: "Revise State Management Notes",
    description:
      "Review useReducer and Context API patterns from the shopping cart project.",
    priority: "Medium",
    category: "Academic",
    raisedAt: "11 Dec 2026, 08:30 pm",
    dueDate: DEFAULT_DUE_DATE,
    status: "Raised",
  },
  {
    id: "task-3",
    header: "Organize Study Desk & Books",
    description:
      "Sort notebooks, chargers, and reference sheets for smooth daily study sessions.",
    priority: "Low",
    category: "Personal",
    raisedAt: "10 Dec 2026, 05:15 pm",
    dueDate: DEFAULT_DUE_DATE,
    status: "Closed",
  },
];