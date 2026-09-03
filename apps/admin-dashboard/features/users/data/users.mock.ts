import type { User } from "../types";

export const usersMock: User[] = [
  {
    id: 1,
    name: "Ahmed Ali",
    email: "ahmed@example.com",
    role: "Admin",
    status: "Active",
    createdAt: "2026-08-20",
  },
  {
    id: 2,
    name: "Sara Mohamed",
    email: "sara@example.com",
    role: "Editor",
    status: "Active",
    createdAt: "2026-08-18",
  },
  {
    id: 3,
    name: "Omar Hassan",
    email: "omar@example.com",
    role: "User",
    status: "Inactive",
    createdAt: "2026-08-15",
  },
  {
    id: 4,
    name: "Mariam Ahmed",
    email: "mariam@example.com",
    role: "Editor",
    status: "Active",
    createdAt: "2026-08-12",
  },
];