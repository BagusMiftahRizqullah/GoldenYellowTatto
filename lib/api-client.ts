/**
 * API Client — semua fungsi fetch terpusat.
 * Digunakan oleh React Query hooks & Zustand stores.
 */

// ─── Types ───────────────────────────────────────────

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
  bio?: string;
  specialty?: string;
  image?: string;
  instagram?: string;
  order?: number;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  date: string;
  timeSlot?: string;
  slotTime?: string;
  status: BookingStatus;
  eventId?: string;
  artist?: Artist;
  designDescription?: string;
  style?: string;
  placement?: string;
  size?: string;
  sizeCategory?: string;
  sizeLabel?: string;
  details?: string;
  dpAmount?: number;
  dpProofUrl?: string;
  referenceImage?: string;
  createdAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  publishedBlogCount?: number;
}

export interface BlogCategoryRelation {
  blogCategory: BlogCategory;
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

export interface PortfolioItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  artistId?: string;
  artist?: Artist;
  categoryId?: string;
  category?: string;
  portfolioCategory?: { id: string; name: string; slug: string };
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
}

export interface StudioPhoto {
  id: string;
  title: string;
  imageUrl: string;
  alt?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface MediaItem {
  objectName: string;
  url: string;
  size: number;
  lastModified: string;
}

export interface LandingPageSection {
  [key: string]: unknown;
}

export interface SettingValue {
  phone: string;
  email: string;
  address: string;
  instagram: string;
  tiktok: string;
  mapsEmbed: string;
  waNumber: string;
  primaryColor: string;
  fontFamily: string;
  logoUrl: string;
  siteName: string;
  siteDescription: string;
  [key: string]: string;
}

export interface BookingSetting {
  booking_deposit_amount?: string;
  booking_deposit_tiers?: string;
  booking_confirm_message?: string;
  booking_payment_methods?: string;
  booking_time_slots?: string;
  booking_max_bookings?: string;
  [key: string]: string | undefined;
}

export interface CalendarSlot {
  time: string;
  booked: number;
  max: number;
  available: boolean;
}

export interface CalendarSlotsResponse {
  success: boolean;
  slots: CalendarSlot[];
  error?: string;
}

// ─── Helper ──────────────────────────────────────────

async function request<T>(
  url: string,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

// ─── Dashboard ───────────────────────────────────────

export async function fetchDashboard(): Promise<{
  analytics: DashboardAnalytics;
  recentBookings: Booking[];
}> {
  return request("/api/admin/dashboard");
}

// ─── Me / Auth ───────────────────────────────────────

export async function fetchMe(): Promise<{ user: User }> {
  return request("/api/admin/me");
}

export async function loginApi(data: {
  email: string;
  password: string;
}): Promise<{ user: User; expiresAt: string }> {
  return request("/api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function logoutApi(): Promise<void> {
  await fetch("/api/admin/logout", { method: "POST" });
}

// ─── Settings (public & admin) ───────────────────────

export async function fetchPublicSettings(): Promise<SettingValue> {
  const res = await request<{ settings: SettingValue }>("/api/settings");
  return (res.settings ?? {}) as SettingValue;
}

export async function fetchAdminSettings(): Promise<SettingValue> {
  const res = await request<{ settings: SettingValue }>("/api/admin/settings");
  return (res.settings ?? {}) as SettingValue;
}

export async function updateAdminSettings(
  values: Record<string, string>
): Promise<void> {
  const promises = Object.entries(values).map(([key, value]) =>
    request("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    })
  );
  await Promise.all(promises);
}

// ─── Bookings ────────────────────────────────────────

export async function fetchBookings(params: {
  page: number;
  statusFilter: string;
  search: string;
}): Promise<{ bookings: Booking[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.statusFilter !== "ALL") sp.set("status", params.statusFilter);
  if (params.search) sp.set("search", params.search);
  return request(`/api/admin/bookings?${sp.toString()}`);
}

export async function updateBookingStatusApi(
  id: string,
  status: string
): Promise<void> {
  return request("/api/admin/bookings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, status }),
  });
}

export async function updateBookingApi(
  id: string,
  data: Record<string, unknown>
): Promise<void> {
  return request("/api/admin/bookings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export interface WAReminderResponse {
  success: boolean;
  waUrl?: string;
  message?: string;
  via?: string;
}

export async function sendWAReminderApi(
  id: string,
  message?: string
): Promise<WAReminderResponse> {
  return request("/api/admin/bookings/send-wa", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, message }),
  });
}

// ─── Users ───────────────────────────────────────────

export async function fetchUsers(params: {
  page: number;
  search: string;
}): Promise<{ users: User[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.search) sp.set("search", params.search);
  return request(`/api/admin/users?${sp.toString()}`);
}

export async function createUserApi(data: {
  name: string;
  email: string;
  password: string;
  role: string;
}): Promise<void> {
  return request("/api/admin/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updateUserApi(
  id: string,
  data: {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
  }
): Promise<void> {
  return request(`/api/admin/users/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteUserApi(id: string): Promise<void> {
  return request(`/api/admin/users/${id}`, { method: "DELETE" });
}

// ─── Artists (admin) ─────────────────────────────────

export async function fetchArtists(): Promise<Artist[]> {
  const data = await request<{ artists: Artist[] }>("/api/admin/artists");
  return data.artists ?? [];
}

export async function fetchPublicArtists(): Promise<Artist[]> {
  const data = await request<{ artists: Artist[] }>("/api/artists");
  return data.artists ?? [];
}

export async function createArtistApi(data: Partial<Artist>): Promise<void> {
  return request("/api/admin/artists", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updateArtistApi(
  id: string,
  data: Partial<Artist>
): Promise<void> {
  return request("/api/admin/artists", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export async function deleteArtistApi(id: string): Promise<void> {
  return request("/api/admin/artists", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

// ─── Blogs ───────────────────────────────────────────

export async function fetchBlogs(params: {
  page: number;
  search: string;
}): Promise<{ blogs: Blog[]; totalPages: number }> {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  if (params.search) sp.set("search", params.search);
  return request(`/api/admin/blogs?${sp.toString()}`);
}

export async function fetchBlog(slug: string): Promise<Blog> {
  return request(`/api/admin/blogs/${slug}`);
}

/** Public: ambil satu blog yang published=true berdasarkan slug */
export async function fetchPublicBlog(slug: string): Promise<Blog> {
  return request(`/api/blogs/${slug}`);
}

/** Public: ambil daftar blog yang published=true */
export async function fetchPublicBlogs(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<{ blogs: Blog[]; total: number; page: number; totalPages: number }> {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.search) sp.set("search", params.search);
  return request(`/api/blogs?${sp.toString()}`);
}

/** Public: ambil kategori blog beserta jumlah artikel published */
export async function fetchPublicBlogCategories(): Promise<BlogCategory[]> {
  const data = await request<{ categories: BlogCategory[] }>("/api/blog-categories");
  return data.categories ?? [];
}

export async function createBlogApi(data: Partial<Blog>): Promise<Blog> {
  return request("/api/admin/blogs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updateBlogApi(
  slug: string,
  data: Partial<Blog>
): Promise<Blog> {
  return request(`/api/admin/blogs/${slug}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function deleteBlogApi(slug: string): Promise<void> {
  return request(`/api/admin/blogs/${slug}`, { method: "DELETE" });
}

// ─── Blog Categories ─────────────────────────────────

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  const data = await request<{ categories: BlogCategory[] }>("/api/admin/blog-categories");
  return data.categories ?? [];
}

export async function createBlogCategoryApi(data: {
  name: string;
  slug: string;
}): Promise<void> {
  return request("/api/admin/blog-categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updateBlogCategoryApi(
  id: string,
  data: { name: string; slug: string }
): Promise<void> {
  return request("/api/admin/blog-categories", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export async function deleteBlogCategoryApi(id: string): Promise<void> {
  return request("/api/admin/blog-categories", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

// ─── Portfolios ──────────────────────────────────────

export async function fetchPortfolios(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  categoryId?: string;
  artistId?: string;
  seed?: string;
  spread?: "category";
}): Promise<{ portfolios: PortfolioItem[]; total: number; page: number; totalPages: number }> {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.search) sp.set("search", params.search);
  if (params.category) sp.set("category", params.category);
  if (params.categoryId) sp.set("categoryId", params.categoryId);
  if (params.artistId) sp.set("artistId", params.artistId);
  if (params.seed) sp.set("seed", params.seed);
  if (params.spread) sp.set("spread", params.spread);
  return request(`/api/admin/portfolios?${sp.toString()}`);
}

export async function createPortfolioApi(
  data: Partial<PortfolioItem>
): Promise<void> {
  return request("/api/admin/portfolios", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updatePortfolioApi(
  id: string,
  data: Partial<PortfolioItem>
): Promise<void> {
  return request("/api/admin/portfolios", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export async function deletePortfolioApi(id: string): Promise<void> {
  return request("/api/admin/portfolios", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

// ─── Portfolio Categories ────────────────────────────

export async function fetchPortfolioCategories(): Promise<PortfolioCategory[]> {
  const data = await request<{ categories: PortfolioCategory[] }>("/api/admin/portfolio-categories");
  return data.categories ?? [];
}

export async function createPortfolioCategoryApi(data: {
  name: string;
  slug: string;
}): Promise<void> {
  return request("/api/admin/portfolio-categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updatePortfolioCategoryApi(
  id: string,
  data: { name: string; slug: string }
): Promise<void> {
  return request("/api/admin/portfolio-categories", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export async function deletePortfolioCategoryApi(id: string): Promise<void> {
  return request("/api/admin/portfolio-categories", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

// ─── Landing Page ────────────────────────────────────

export async function fetchLandingPageSection(
  section: string
): Promise<LandingPageSection> {
  const res = await request<{ success: boolean; data: LandingPageSection }>(
    `/api/landing-page/${section}`
  );
  return res.data ?? {};
}

export async function updateLandingPageSection(
  section: string,
  data: LandingPageSection
): Promise<void> {
  return request(`/api/admin/landing-page/${section}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

// ─── Media ───────────────────────────────────────────

export interface PaginatedMediaResponse {
  items: MediaItem[];
  total: number;
  page: number;
  totalPages: number;
}

export async function fetchMedia(params: {
  prefix?: string;
  page?: number;
  pageSize?: number;
}): Promise<PaginatedMediaResponse> {
  const sp = new URLSearchParams();
  if (params.prefix) sp.set("prefix", params.prefix);
  if (params.page) sp.set("page", String(params.page));
  if (params.pageSize) sp.set("pageSize", String(params.pageSize));
  const data = await request<PaginatedMediaResponse>(
    `/api/admin/media?${sp.toString()}`
  );
  return data;
}

export async function deleteMediaApi(objectName: string): Promise<void> {
  return request(
    `/api/admin/media?objectName=${encodeURIComponent(objectName)}`,
    { method: "DELETE" }
  );
}

export async function uploadMediaApi(
  formData: FormData,
  onProgress?: (percent: number) => void
): Promise<MediaItem> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload-image");

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable && onProgress) {
        const percent = Math.round((e.loaded / e.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener("load", () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve(data);
        } catch {
          reject(new Error("Invalid upload response"));
        }
      } else {
        try {
          const body = JSON.parse(xhr.responseText);
          reject(new Error(body.error || `Upload failed (${xhr.status})`));
        } catch {
          reject(new Error(`Upload failed (${xhr.status})`));
        }
      }
    });

    xhr.addEventListener("error", () => {
      reject(new Error("Failed to send the file"));
    });

    xhr.addEventListener("abort", () => {
      reject(new Error("Upload canceled"));
    });

    xhr.send(formData);
  });
}

// ─── Upload Presigned ────────────────────────────────

export async function requestPresignedUrl(data: {
  fileName: string;
  contentType: string;
  prefix: string;
}): Promise<{ presignedUrl: string; publicUrl: string }> {
  return request("/api/upload/presigned", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function uploadViaPresigned(
  file: File,
  prefix: string
): Promise<string> {
  const { presignedUrl, publicUrl } = await requestPresignedUrl({
    fileName: file.name,
    contentType: file.type || "image/jpeg",
    prefix,
  });

  const uploadRes = await fetch(presignedUrl, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": file.type || "image/jpeg" },
  });

  if (!uploadRes.ok) {
    throw new Error(`Upload failed (HTTP ${uploadRes.status})`);
  }

  return publicUrl;
}

// ─── Public Booking Upload ──────────────────────────

export type BookingUploadPurpose = "reference" | "deposit";

export async function uploadBookingImage(
  file: File,
  purpose: BookingUploadPurpose,
): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("purpose", purpose);

  const response = await request<{
    success: boolean;
    data: { url: string };
  }>("/api/booking/upload", {
    method: "POST",
    body: formData,
  });

  return response.data.url;
}

// ─── Calendar ────────────────────────────────────────

export async function fetchCalendarSlots(
  date: string
): Promise<CalendarSlotsResponse> {
  return request(`/api/calendar/slots?date=${date}`);
}

// ─── Studio Photos ───────────────────────────────────

export async function fetchStudioPhotos(params: {
  page?: number;
  limit?: number;
  search?: string;
}): Promise<{ studioPhotos: StudioPhoto[]; total: number; page: number; totalPages: number }> {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.limit) sp.set("limit", String(params.limit));
  if (params.search) sp.set("search", params.search);
  return request(`/api/admin/studio-photos?${sp.toString()}`);
}

export async function fetchPublicStudioPhotos(): Promise<StudioPhoto[]> {
  const data = await request<{ studioPhotos: StudioPhoto[] }>(
    "/api/studio-photos?limit=50"
  );
  return data.studioPhotos ?? [];
}

// ─── Baca publik ────────────────────────────────────
// Halaman publik memakai endpoint tanpa /admin. Route /api/admin/* seluruhnya
// menuntut sesi admin, jadi pemanggilan dari halaman publik harus lewat sini.

export async function fetchPublicPortfolios(params: {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  categoryId?: string;
  artistId?: string;
  seed?: string;
  spread?: "category";
}): Promise<{ portfolios: PortfolioItem[]; total: number; page: number; totalPages: number }> {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") sp.set(key, String(value));
  }
  return request(`/api/portfolio-items?${sp.toString()}`);
}

export async function fetchPublicPortfolioCategories(): Promise<PortfolioCategory[]> {
  const data = await request<{ categories: PortfolioCategory[] }>(
    "/api/portfolio-categories"
  );
  return data.categories ?? [];
}

export async function createStudioPhotoApi(
  data: Partial<StudioPhoto>
): Promise<void> {
  return request("/api/admin/studio-photos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

export async function updateStudioPhotoApi(
  id: string,
  data: Partial<StudioPhoto>
): Promise<void> {
  return request("/api/admin/studio-photos", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id, ...data }),
  });
}

export async function deleteStudioPhotoApi(id: string): Promise<void> {
  return request("/api/admin/studio-photos", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
}

// ─── Booking Settings ────────────────────────────────

export async function fetchBookingSettings(): Promise<Record<string, string>> {
  const res = await request<{ settings: Record<string, string> }>("/api/settings");
  const all = res.settings ?? {};
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(all)) {
    if (key.startsWith("booking_")) {
      result[key] = value;
    }
  }
  return result;
}

export async function updateBookingSettingsApi(
  data: Record<string, string>
): Promise<void> {
  return request("/api/admin/booking-settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}
