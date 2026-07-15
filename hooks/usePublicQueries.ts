"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchPublicSettings,
  fetchPublicArtists,
  fetchLandingPageSection,
  fetchPortfolios,
  fetchCalendarSlots,
  fetchBookingSettings,
  type Artist,
  type PortfolioItem,
  type SettingValue,
  type BookingSetting,
  type CalendarSlot,
  type CalendarSlotsResponse,
  type LandingPageSection,
} from "@/lib/api-client";

// ─── Re-export types ─────────────────────────────────
export type { Artist, PortfolioItem, SettingValue, BookingSetting, CalendarSlot, CalendarSlotsResponse, LandingPageSection };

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

export function usePublicArtists() {
  return useQuery({
    queryKey: publicKeys.artists(),
    queryFn: fetchPublicArtists,
    staleTime: 5 * 60 * 1000,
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

// ─── Portfolios ──────────────────────────────────────

export function usePublicPortfolios(params: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  artistId?: string;
}) {
  return useQuery({
    queryKey: publicKeys.portfolios(params),
    queryFn: () => fetchPortfolios(params),
    staleTime: 2 * 60 * 1000,
  });
}

// ─── Calendar Slots ──────────────────────────────────

export function useCalendarSlots(date: string) {
  return useQuery({
    queryKey: publicKeys.calendarSlots(date),
    queryFn: () => fetchCalendarSlots(date),
    enabled: !!date,
    staleTime: 30 * 1000, // 30 detik agar slot selalu fresh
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