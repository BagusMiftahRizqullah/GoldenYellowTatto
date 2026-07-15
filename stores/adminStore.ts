/**
 * Admin Store — hanya UI state (filter, modal, search, pagination).
 * Fetching data ditangani oleh React Query hooks (useAdminQueries.ts).
 */
"use client";

import { create } from "zustand";
import { devtools } from "zustand/middleware";

// ─── Types ───────────────────────────────────────────

export type BookingStatus =
  | "PENDING_DP"
  | "DP_CONFIRMED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export type Page = "dashboard" | "bookings" | "users" | "blogs" | "settings";

export interface AdminState {
  // Active page
  activePage: Page;
  setActivePage: (page: Page) => void;

  // Bookings filter
  bookingsPage: number;
  bookingsStatusFilter: string;
  bookingsSearch: string;
  selectedBookingId: string | null;
  setBookingsPage: (page: number) => void;
  setBookingsStatusFilter: (status: string) => void;
  setBookingsSearch: (q: string) => void;
  setSelectedBookingId: (id: string | null) => void;

  // Users filter
  usersPage: number;
  usersSearch: string;
  setUsersPage: (page: number) => void;
  setUsersSearch: (q: string) => void;

  // User modal
  userId: string | null;
  userModal: {
    name: string;
    email: string;
    password: string;
    role: string;
  };
  setUserId: (id: string | null) => void;
  setUserModal: (m: Partial<AdminState["userModal"]>) => void;
  resetUserModal: () => void;

  // Blogs filter
  blogsPage: number;
  blogsSearch: string;
  setBlogsPage: (page: number) => void;
  setBlogsSearch: (q: string) => void;
}

// ─── Default modal ───────────────────────────────────

const defaultUserModal = {
  name: "",
  email: "",
  password: "",
  role: "admin",
};

// ─── Store ───────────────────────────────────────────

export const useAdminStore = create<AdminState>()(
  devtools(
    (set) => ({
      activePage: "dashboard",
      setActivePage: (page) => set({ activePage: page }),

      // Bookings
      bookingsPage: 1,
      bookingsStatusFilter: "ALL",
      bookingsSearch: "",
      selectedBookingId: null,
      setBookingsPage: (page) => set({ bookingsPage: page }),
      setBookingsStatusFilter: (status) =>
        set({ bookingsStatusFilter: status, bookingsPage: 1 }),
      setBookingsSearch: (q) =>
        set({ bookingsSearch: q, bookingsPage: 1 }),
      setSelectedBookingId: (id) => set({ selectedBookingId: id }),

      // Users
      usersPage: 1,
      usersSearch: "",
      setUsersPage: (page) => set({ usersPage: page }),
      setUsersSearch: (q) => set({ usersSearch: q, usersPage: 1 }),

      // User modal
      userId: null,
      userModal: { ...defaultUserModal },
      setUserId: (id) =>
        set({
          userId: id,
          userModal: { ...defaultUserModal },
        }),
      setUserModal: (m) =>
        set((s) => ({ userModal: { ...s.userModal, ...m } })),
      resetUserModal: () =>
        set({
          userId: null,
          userModal: { ...defaultUserModal },
        }),

      // Blogs
      blogsPage: 1,
      blogsSearch: "",
      setBlogsPage: (page) => set({ blogsPage: page }),
      setBlogsSearch: (q) => set({ blogsSearch: q, blogsPage: 1 }),
    }),
    { name: "admin-store" }
  )
);