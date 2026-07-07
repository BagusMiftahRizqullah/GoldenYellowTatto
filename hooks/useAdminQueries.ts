"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// --------------- types (shared) ---------------
export type BookingStatus =
  | "PENDING_DP"
  | "DP_CONFIRMED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

export interface DashboardAnalytics {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  thisMonthBookings: number;
}

export interface Artist {
  id: string;
  name: string;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  artist?: Artist;
  designDescription?: string;
  placement?: string;
  size?: string;
  eventId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

// --------------- constants ---------------
export const statusColors: Record<string, string> = {
  PENDING_DP: "text-yellow-400 border-yellow-500/50 bg-yellow-500/10",
  DP_CONFIRMED: "text-orange-400 border-orange-500/50 bg-orange-500/10",
  CONFIRMED: "text-blue-400 border-blue-500/50 bg-blue-500/10",
  COMPLETED: "text-emerald-400 border-emerald-500/50 bg-emerald-500/10",
  CANCELLED: "text-red-400 border-red-500/50 bg-red-500/10",
};

export const statusLabels: Record<string, string> = {
  PENDING_DP: "Pending DP",
  DP_CONFIRMED: "DP Confirmed",
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

// --------------- fetchers ---------------
async function fetchDashboard(): Promise<{
  analytics: DashboardAnalytics;
  recentBookings: Booking[];
}> {
  const res = await fetch("/api/admin/dashboard");
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to load dashboard");
  }
  return res.json();
}

async function fetchBookings(params: {
  page: number;
  statusFilter: string;
  search: string;
}): Promise<{ bookings: Booking[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.statusFilter !== "ALL") sp.set("status", params.statusFilter);
  if (params.search) sp.set("search", params.search);
  const res = await fetch(`/api/admin/bookings?${sp.toString()}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to load bookings");
  }
  return res.json();
}

async function updateBookingStatusApi(id: string, status: string) {
  const res = await fetch(`/api/admin/bookings/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update status");
  }
  return res.json();
}

async function fetchUsers(params: {
  page: number;
  search: string;
}): Promise<{ users: User[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.search) sp.set("search", params.search);
  const res = await fetch(`/api/admin/users?${sp.toString()}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to load users");
  }
  return res.json();
}

async function deleteUserApi(id: string) {
  const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to delete user");
  }
  return res.json();
}

// --------------- hooks ---------------

/** Dashboard */
export function useDashboard() {
  return useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: fetchDashboard,
  });
}

/** Bookings */
export function useBookings(page: number, statusFilter: string, search: string) {
  return useQuery({
    queryKey: ["admin", "bookings", page, statusFilter, search],
    queryFn: () => fetchBookings({ page, statusFilter, search }),
    placeholderData: (prev) => prev,
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateBookingStatusApi(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "bookings"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

/** Users */
export function useUsers(page: number, search: string) {
  return useQuery({
    queryKey: ["admin", "users", page, search],
    queryFn: () => fetchUsers({ page, search }),
    placeholderData: (prev) => prev,
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteUserApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}