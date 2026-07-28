"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchDashboard,
  fetchBookings,
  updateBookingStatusApi,
  updateBookingApi,
  sendWAReminderApi,
  fetchUsers,
  createUserApi,
  updateUserApi,
  deleteUserApi,
  fetchBlogs,
  fetchBlog,
  createBlogApi,
  updateBlogApi,
  deleteBlogApi,
  fetchBlogCategories,
  createBlogCategoryApi,
  updateBlogCategoryApi,
  deleteBlogCategoryApi,
  fetchPortfolios,
  createPortfolioApi,
  updatePortfolioApi,
  deletePortfolioApi,
  fetchPortfolioCategories,
  createPortfolioCategoryApi,
  updatePortfolioCategoryApi,
  deletePortfolioCategoryApi,
  fetchArtists,
  createArtistApi,
  updateArtistApi,
  deleteArtistApi,
  fetchAdminSettings,
  updateAdminSettings,
  fetchLandingPageSection,
  updateLandingPageSection,
  fetchMedia,
  deleteMediaApi,
  uploadMediaApi,
  fetchBookingSettings,
  updateBookingSettingsApi,
  fetchMe,
  type DashboardAnalytics,
  type Booking,
  type User,
  type Blog,
  type BlogCategory,
  type Artist,
  type PortfolioItem,
  type PortfolioCategory,
  type MediaItem,
  type PaginatedMediaResponse,
  type LandingPageSection as LandingPageSectionType,
  type SettingValue,
  type BookingSetting,
  type StudioPhoto,
  fetchStudioPhotos,
  createStudioPhotoApi,
  updateStudioPhotoApi,
  deleteStudioPhotoApi,
} from "@/lib/api-client";

// ─── Re-export types ─────────────────────────────────
export type { DashboardAnalytics, Booking, User, Blog, BlogCategory, Artist, PortfolioItem, PortfolioCategory, MediaItem, PaginatedMediaResponse, SettingValue, BookingSetting, StudioPhoto };
export type { LandingPageSectionType as LandingPageSection };

export type BookingStatus =
  | "PENDING_DP"
  | "DP_CONFIRMED"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED";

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

// ─── Shared Query Key Factory ────────────────────────

export const adminKeys = {
  all: ["admin"] as const,
  dashboard: () => [...adminKeys.all, "dashboard"] as const,
  bookings: (page: number, statusFilter: string, search: string) =>
    [...adminKeys.all, "bookings", page, statusFilter, search] as const,
  bookingList: () => [adminKeys.all, "bookings"] as const,
  users: (page: number, search: string) =>
    [...adminKeys.all, "users", page, search] as const,
  userList: () => [...adminKeys.all, "users"] as const,
  blogs: (page: number, search: string) =>
    [...adminKeys.all, "blogs", page, search] as const,
  blogList: () => [...adminKeys.all, "blogs"] as const,
  blog: (slug: string) => [...adminKeys.all, "blog", slug] as const,
  blogCategories: () => [...adminKeys.all, "blogCategories"] as const,
  portfolios: (params: Record<string, unknown>) =>
    [...adminKeys.all, "portfolios", params] as const,
  portfolioList: () => [...adminKeys.all, "portfolios"] as const,
  portfolioCategories: () => [...adminKeys.all, "portfolioCategories"] as const,
  artists: () => [...adminKeys.all, "artists"] as const,
  settings: () => [...adminKeys.all, "settings"] as const,
  landingPage: (section: string) => [...adminKeys.all, "landingPage", section] as const,
  media: (prefix?: string, page?: number, pageSize?: number) =>
    [...adminKeys.all, "media", prefix ?? "", page ?? 1, pageSize ?? 20] as const,
  me: () => [...adminKeys.all, "me"] as const,
  bookingSettings: () => [...adminKeys.all, "bookingSettings"] as const,
  studioPhotos: (params: Record<string, unknown>) =>
    [...adminKeys.all, "studioPhotos", params] as const,
  studioPhotoList: () => [...adminKeys.all, "studioPhotos"] as const,
};

// ─── Dashboard ───────────────────────────────────────

export function useDashboard() {
  return useQuery({
    queryKey: adminKeys.dashboard(),
    queryFn: fetchDashboard,
  });
}

// ─── Bookings ────────────────────────────────────────

export function useBookings(page: number, statusFilter: string, search: string) {
  return useQuery({
    queryKey: adminKeys.bookings(page, statusFilter, search),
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
      qc.invalidateQueries({ queryKey: adminKeys.bookingList() });
      qc.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
}

export function useUpdateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      updateBookingApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.bookingList() });
      qc.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
}

export function useSendWAReminder() {
  return useMutation({
    mutationFn: ({ id, message }: { id: string; message?: string }) =>
      sendWAReminderApi(id, message),
  });
}

// ─── Users ───────────────────────────────────────────

export function useUsers(page: number, search: string) {
  return useQuery({
    queryKey: adminKeys.users(page, search),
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
      qc.invalidateQueries({ queryKey: adminKeys.userList() });
      qc.invalidateQueries({ queryKey: adminKeys.dashboard() });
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
      qc.invalidateQueries({ queryKey: adminKeys.userList() });
      qc.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
}

export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteUserApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.userList() });
      qc.invalidateQueries({ queryKey: adminKeys.dashboard() });
    },
  });
}

// ─── Blogs ───────────────────────────────────────────

export function useBlogs(page: number, search: string) {
  return useQuery({
    queryKey: adminKeys.blogs(page, search),
    queryFn: () => fetchBlogs({ page, search }),
    placeholderData: (prev) => prev,
  });
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: adminKeys.blog(slug),
    queryFn: () => fetchBlog(slug),
    enabled: !!slug,
  });
}

export function useCreateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Blog>) => createBlogApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogList() });
    },
  });
}

export function useUpdateBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ slug, data }: { slug: string; data: Partial<Blog> }) =>
      updateBlogApi(slug, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogList() });
      qc.invalidateQueries({ queryKey: adminKeys.blog("") });
    },
  });
}

export function useDeleteBlog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => deleteBlogApi(slug),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogList() });
    },
  });
}

// ─── Blog Categories ─────────────────────────────────

export function useBlogCategories() {
  return useQuery({
    queryKey: adminKeys.blogCategories(),
    queryFn: fetchBlogCategories,
  });
}

export function useCreateBlogCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; slug: string }) =>
      createBlogCategoryApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogCategories() });
    },
  });
}

export function useUpdateBlogCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { name: string; slug: string } }) =>
      updateBlogCategoryApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogCategories() });
    },
  });
}

export function useDeleteBlogCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteBlogCategoryApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.blogCategories() });
    },
  });
}

// ─── Portfolios ──────────────────────────────────────

export function usePortfolios(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  artistId?: string;
}) {
  return useQuery({
    queryKey: adminKeys.portfolios(params),
    queryFn: () => fetchPortfolios(params),
    placeholderData: (prev) => prev,
  });
}

export function useCreatePortfolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<PortfolioItem>) => createPortfolioApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioList() });
    },
  });
}

export function useUpdatePortfolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<PortfolioItem> }) =>
      updatePortfolioApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioList() });
    },
  });
}

export function useDeletePortfolio() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePortfolioApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioList() });
    },
  });
}

// ─── Portfolio Categories ────────────────────────────

export function usePortfolioCategories() {
  return useQuery({
    queryKey: adminKeys.portfolioCategories(),
    queryFn: fetchPortfolioCategories,
  });
}

export function useCreatePortfolioCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; slug: string }) =>
      createPortfolioCategoryApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioCategories() });
    },
  });
}

export function useUpdatePortfolioCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { name: string; slug: string };
    }) => updatePortfolioCategoryApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioCategories() });
    },
  });
}

export function useDeletePortfolioCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePortfolioCategoryApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.portfolioCategories() });
    },
  });
}

// ─── Artists ─────────────────────────────────────────

export function useArtists() {
  return useQuery({
    queryKey: adminKeys.artists(),
    queryFn: fetchArtists,
  });
}

export function useCreateArtist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<Artist>) => createArtistApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.artists() });
    },
  });
}

export function useUpdateArtist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Artist> }) =>
      updateArtistApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.artists() });
    },
  });
}

export function useDeleteArtist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteArtistApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.artists() });
    },
  });
}

// ─── Settings ────────────────────────────────────────

export function useAdminSettings() {
  return useQuery({
    queryKey: adminKeys.settings(),
    queryFn: fetchAdminSettings,
  });
}

export function useUpdateAdminSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (values: Record<string, string>) =>
      updateAdminSettings(values),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.settings() });
    },
  });
}

// ─── Landing Page ────────────────────────────────────

export function useLandingPageSection(section: string) {
  return useQuery({
    queryKey: adminKeys.landingPage(section),
    queryFn: () => fetchLandingPageSection(section),
    enabled: !!section,
  });
}

export function useUpdateLandingPageSection() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      section,
      data,
    }: {
      section: string;
      data: LandingPageSectionType;
    }) => updateLandingPageSection(section, data),
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({
        queryKey: adminKeys.landingPage(variables.section),
      });
    },
  });
}

// ─── Me / Auth ───────────────────────────────────────

export function useMe() {
  return useQuery({
    queryKey: adminKeys.me(),
    queryFn: fetchMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Media ───────────────────────────────────────────

export function useMedia(prefix: string, page: number = 1, pageSize: number = 20) {
  return useQuery({
    queryKey: adminKeys.media(prefix, page, pageSize),
    queryFn: () => fetchMedia({ prefix, page, pageSize }),
    placeholderData: (prev) => prev,
  });
}

export function useDeleteMedia() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (objectName: string) => deleteMediaApi(objectName),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["admin", "media"],
        exact: false,
      });
    },
  });
}

export function useUploadMedia() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      formData,
      onProgress,
    }: {
      formData: FormData;
      onProgress?: (percent: number) => void;
    }) => uploadMediaApi(formData, onProgress),
    onSuccess: () => {
      qc.invalidateQueries({
        queryKey: ["admin", "media"],
        exact: false,
      });
    },
  });
}

// ─── Booking Settings ────────────────────────────────

export function useBookingSettings() {
  return useQuery({
    queryKey: adminKeys.bookingSettings(),
    queryFn: fetchBookingSettings,
  });
}

export function useUpdateBookingSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Record<string, string>) =>
      updateBookingSettingsApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.bookingSettings() });
    },
  });
}

// ─── Studio Photos ───────────────────────────────────

export function useStudioPhotos(params: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: adminKeys.studioPhotos(params),
    queryFn: () => fetchStudioPhotos(params),
  });
}

export function useCreateStudioPhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<StudioPhoto>) => createStudioPhotoApi(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.studioPhotoList() });
    },
  });
}

export function useUpdateStudioPhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }: { id: string } & Partial<StudioPhoto>) =>
      updateStudioPhotoApi(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.studioPhotoList() });
    },
  });
}

export function useDeleteStudioPhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteStudioPhotoApi(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: adminKeys.studioPhotoList() });
    },
  });
}
