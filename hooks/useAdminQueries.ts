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
  slotTime: string;
  status: BookingStatus;
  artist?: Artist;
  designDescription?: string;
  placement?: string;
  size?: string;
  eventId?: string;
  dpProofUrl?: string;
  referenceImage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export interface BlogCategoryRelation {
  blogCategory: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  author?: { name: string };
  categories?: BlogCategoryRelation[];
  categoryIds?: string[];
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
  const res = await fetch("/api/admin/bookings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update status");
  }
  return res.json();
}

async function updateBookingApi(id: string, data: Record<string, unknown>) {
  const res = await fetch("/api/admin/bookings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update booking");
  }
  return res.json();
}

async function sendWAReminderApi(id: string, message?: string) {
  const res = await fetch("/api/admin/bookings/send-wa", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, message }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to send WA");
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

async function createUserApi(data: {
  name: string;
  email: string;
  password: string;
  role: string;
}) {
  const res = await fetch("/api/admin/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create user");
  }
  return res.json();
}

async function updateUserApi(
  id: string,
  data: { name?: string; email?: string; password?: string; role?: string }
) {
  const res = await fetch(`/api/admin/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update user");
  }
  return res.json();
}

// Blogs
async function fetchBlogs(params: {
  page: number;
  search: string;
}): Promise<{ blogs: Blog[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.search) sp.set("search", params.search);
  const res = await fetch(`/api/admin/blogs?${sp.toString()}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to load blogs");
  }
  return res.json();
}

async function fetchBlog(slug: string): Promise<Blog> {
  const res = await fetch(`/api/admin/blogs/${slug}`);
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to load blog");
  }
  return res.json();
}

async function createBlogApi(data: Partial<Blog>) {
  const res = await fetch("/api/admin/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create blog");
  }
  return res.json();
}

async function updateBlogApi(slug: string, data: Partial<Blog>) {
  const res = await fetch(`/api/admin/blogs/${slug}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to update blog");
  }
  return res.json();
}

async function deleteBlogApi(slug: string) {
  const res = await fetch(`/api/admin/blogs/${slug}`, { method: "DELETE" });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to delete blog");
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

export function useUpdateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      updateBookingApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "bookings"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useSendWAReminder() {
  return useMutation({
    mutationFn: ({ id, message }: { id: string; message?: string }) =>
      sendWAReminderApi(id, message),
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

export function useCreateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: {
      name: string;
      email: string;
      password: string;
      role: string;
    }) => createUserApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name?: string; email?: string; password?: string; role?: string };
    }) => updateUserApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "users"] });
      qc.invalidateQueries({ queryKey: ["admin", "dashboard"] });
    },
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

/** Blogs */
export function useBlogs(page: number, search: string) {
  return useQuery({
    queryKey: ["admin", "blogs", page, search],
    queryFn: () => fetchBlogs({ page, search }),
    placeholderData: (prev) => prev,
  });
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: ["admin", "blog", slug],
    queryFn: () => fetchBlog(slug),
    enabled: !!slug,
  });
}

export function useCreateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Blog>) => createBlogApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
    },
  });
}

export function useUpdateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: Partial<Blog> }) =>
      updateBlogApi(slug, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
      qc.invalidateQueries({ queryKey: ["admin", "blog"] });
    },
  });
}

export function useDeleteBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => deleteBlogApi(slug),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
    },
  });
}
