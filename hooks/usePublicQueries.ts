"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import {
  fetchPublicSettings,
  fetchPublicArtists,
  fetchLandingPageSection,
  fetchPublicPortfolios,
  fetchPublicPortfolioCategories,
  fetchCalendarSlots,
  fetchBookingSettings,
  fetchPublicBlogs,
  fetchPublicBlog,
  fetchPublicBlogCategories,
  fetchPublicStudioPhotos,
  type Artist,
  type PortfolioItem,
  type SettingValue,
  type BookingSetting,
  type CalendarSlot,
  type CalendarSlotsResponse,
  type LandingPageSection,
  type Blog,
  type BlogCategory,
  type StudioPhoto,
} from "@/lib/api-client";

// ─── Re-export types ─────────────────────────────────
export type { Artist, PortfolioItem, SettingValue, BookingSetting, CalendarSlot, CalendarSlotsResponse, LandingPageSection, Blog, BlogCategory };

// ─── Query Key Factory ───────────────────────────────

export const publicKeys = {
  all: ["public"] as const,
  settings: () => [...publicKeys.all, "settings"] as const,
  artists: () => [...publicKeys.all, "artists"] as const,
  landingPage: (section: string) =>
    [...publicKeys.all, "landingPage", section] as const,
  portfolios: (params: Record<string, unknown>) =>
    [...publicKeys.all, "portfolios", params] as const,
  calendarSlots: (date: string) =>
    [...publicKeys.all, "calendarSlots", date] as const,
  bookingSettings: () => [...publicKeys.all, "bookingSettings"] as const,
  blogs: (params: Record<string, unknown>) =>
    [...publicKeys.all, "blogs", params] as const,
  blog: (slug: string) => [...publicKeys.all, "blog", slug] as const,
  blogCategories: () => [...publicKeys.all, "blogCategories"] as const,
  studioPhotos: () => [...publicKeys.all, "studioPhotos"] as const,
};

// ─── Settings ────────────────────────────────────────

export function useSettings() {
  return useQuery({
    queryKey: publicKeys.settings(),
    queryFn: fetchPublicSettings,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Artists ─────────────────────────────────────────

export function usePublicArtists(initialData?: Artist[]) {
  return useQuery({
    queryKey: publicKeys.artists(),
    queryFn: fetchPublicArtists,
    staleTime: 5 * 60 * 1000,
    ...(initialData ? { initialData } : {}),
  });
}

// ─── Landing Page Sections ───────────────────────────

export function usePublicLandingPageSection(section: string) {
  return useQuery({
    queryKey: publicKeys.landingPage(section),
    queryFn: () => fetchLandingPageSection(section),
    enabled: !!section,
    staleTime: 2 * 60 * 1000,
  });
}

export function usePublicLandingPageSectionWithInitialData(
  section: string,
  initialData: LandingPageSection,
) {
  return useQuery({
    queryKey: publicKeys.landingPage(section),
    queryFn: () => fetchLandingPageSection(section),
    enabled: !!section,
    staleTime: 2 * 60 * 1000,
    initialData,
  });
}

// ─── Portfolios ──────────────────────────────────────

export function usePublicPortfolios(
  params?: {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    artistId?: string;
    seed?: string;
    spread?: "category";
  },
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: publicKeys.portfolios(params ?? {}),
    queryFn: () => fetchPublicPortfolios(params ?? {}),
    staleTime: 2 * 60 * 1000,
    enabled: options?.enabled ?? true,
    placeholderData: keepPreviousData,
  });
}

// ─── Portfolio Categories (Public) ────────────────────

export function usePublicPortfolioCategories(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: [...publicKeys.all, "portfolioCategories"] as const,
    queryFn: fetchPublicPortfolioCategories,
    staleTime: 5 * 60 * 1000,
    enabled: options?.enabled ?? true,
  });
}

// ─── Calendar Slots ──────────────────────────────────

export function useCalendarSlots(date: string) {
  return useQuery({
    queryKey: publicKeys.calendarSlots(date),
    queryFn: () => fetchCalendarSlots(date),
    enabled: !!date,
    staleTime: 30 * 1000, // 30 seconds so slots stay fresh
  });
}

// ─── Booking Settings ────────────────────────────────

export function usePublicBookingSettings() {
  return useQuery({
    queryKey: publicKeys.bookingSettings(),
    queryFn: fetchBookingSettings,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Google Reviews ──────────────────────────────────

export interface GoogleReviewsData {
  rating: number;
  totalReviews: number;
  reviewsUrl: string;
  recentReviews: {
    author: string;
    rating: number;
    text: string;
    timeDescription: string;
    timestamp: number;
  }[];
}

export function useGoogleReviews() {
  return useQuery({
    queryKey: [...publicKeys.all, "googleReviews"] as const,
    queryFn: async (): Promise<GoogleReviewsData | null> => {
      const res = await fetch("/api/google-reviews");
      const json = await res.json();
      if (!json.success) return null;
      return json.data;
    },
    staleTime: 60 * 60 * 1000, // 1 jam
    gcTime: 2 * 60 * 60 * 1000, // 2 jam
    retry: 1,
  });
}

// ─── Blog (Public) ───────────────────────────────────

export function usePublicBlogs(params: {
  page?: number;
  limit?: number;
  search?: string;
}) {
  return useQuery({
    queryKey: publicKeys.blogs(params),
    queryFn: () => fetchPublicBlogs(params),
    staleTime: 2 * 60 * 1000,
  });
}

export function usePublicBlogCategories() {
  return useQuery({
    queryKey: publicKeys.blogCategories(),
    queryFn: fetchPublicBlogCategories,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePublicBlog(slug: string) {
  return useQuery({
    queryKey: publicKeys.blog(slug),
    queryFn: () => fetchPublicBlog(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000,
  });
}

// ─── Studio Photos ──────────────────────────────────

export function usePublicStudioPhotos(initialData?: StudioPhoto[]) {
  return useQuery({
    queryKey: publicKeys.studioPhotos(),
    queryFn: fetchPublicStudioPhotos,
    staleTime: 5 * 60 * 1000,
    ...(initialData ? { initialData } : {}),
  });
}
