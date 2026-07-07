import { create } from "zustand";

// ---------- Types ----------

export interface DashboardAnalytics {
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  thisMonthBookings: number;
}

export interface DashboardBooking {
  id: string;
  customerName: string;
  customerEmail: string;
  date: string;
  timeSlot: string;
  status: string;
  artist?: { name: string } | null;
  createdAt: string;
}

export const statusColors: Record<string, string> = {
  PENDING_DP: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  DP_CONFIRMED: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  CONFIRMED: "bg-green-500/20 text-green-400 border-green-500/30",
  COMPLETED: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  CANCELLED: "bg-red-500/20 text-red-400 border-red-500/30",
};

export const statusLabels: Record<string, string> = {
  PENDING_DP: "Pending DP",
  DP_CONFIRMED: "DP Dikonfirmasi",
  CONFIRMED: "Dikonfirmasi",
  COMPLETED: "Selesai",
  CANCELLED: "Dibatalkan",
};

// ---------- Dashboard Store ----------

interface DashboardState {
  analytics: DashboardAnalytics | null;
  recentBookings: DashboardBooking[];
  loading: boolean;

  fetchDashboard: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  analytics: null,
  recentBookings: [],
  loading: true,

  fetchDashboard: async () => {
    set({ loading: true });
    try {
      const res = await fetch("/api/admin/dashboard");
      const data = await res.json();
      set({ analytics: data.analytics, recentBookings: data.recentBookings });
    } catch (err) {
      console.error("Error fetching dashboard:", err);
    } finally {
      set({ loading: false });
    }
  },
}));

// ---------- Bookings Store ----------

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  phone: string;
  date: string;
  timeSlot: string;
  status: string;
  eventId: string | null;
  artist?: { name: string } | null;
  createdAt: string;
  designDescription?: string;
  placement?: string;
  size?: string;
}

interface BookingsState {
  bookings: Booking[];
  loading: boolean;
  search: string;
  statusFilter: string;
  page: number;
  totalPages: number;
  selectedBooking: Booking | null;

  fetchBookings: (page?: number, statusFilter?: string, search?: string) => Promise<void>;
  setSearch: (search: string) => void;
  setStatusFilter: (status: string) => void;
  setPage: (page: number) => void;
  setSelectedBooking: (b: Booking | null) => void;
  updateBookingStatus: (id: string, status: string) => Promise<void>;
}

export const useBookingsStore = create<BookingsState>((set, get) => ({
  bookings: [],
  loading: true,
  search: "",
  statusFilter: "ALL",
  page: 1,
  totalPages: 1,
  selectedBooking: null,

  fetchBookings: async (page, statusFilter, search) => {
    const state = get();
    const p = page ?? state.page;
    const s = statusFilter ?? state.statusFilter;
    const q = search ?? state.search;

    set({ loading: true });
    try {
      const params = new URLSearchParams({ page: String(p), limit: "20" });
      if (s !== "ALL") params.set("status", s);
      if (q) params.set("search", q);
      const res = await fetch(`/api/admin/bookings?${params}`);
      const data = await res.json();
      set({ bookings: data.bookings, totalPages: data.totalPages });
    } catch (err) {
      console.error(err);
    } finally {
      set({ loading: false });
    }
  },

  setSearch: (search) => set({ search, page: 1 }),
  setStatusFilter: (status) => set({ statusFilter: status, page: 1 }),
  setPage: (page) => set({ page }),
  setSelectedBooking: (b) => set({ selectedBooking: b }),

  updateBookingStatus: async (id, status) => {
    await fetch("/api/admin/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await get().fetchBookings();
  },
}));

// ---------- Users Store ----------

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface UserForm {
  name: string;
  email: string;
  password: string;
  role: string;
}

interface UsersState {
  users: User[];
  loading: boolean;
  modal: { open: boolean; user?: User };
  form: UserForm;

  fetchUsers: () => Promise<void>;
  openCreateModal: () => void;
  openEditModal: (u: User) => void;
  closeModal: () => void;
  setFormField: <K extends keyof UserForm>(field: K, value: UserForm[K]) => void;
  submitUser: () => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
}

const emptyForm: UserForm = { name: "", email: "", password: "", role: "admin" };

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  loading: true,
  modal: { open: false },
  form: emptyForm,

  fetchUsers: async () => {
    set({ loading: true });
    const res = await fetch("/api/admin/users");
    const data = await res.json();
    set({ users: data.users, loading: false });
  },

  openCreateModal: () =>
    set({ modal: { open: true }, form: emptyForm }),

  openEditModal: (u) =>
    set({
      modal: { open: true, user: u },
      form: { name: u.name, email: u.email, password: "", role: u.role },
    }),

  closeModal: () =>
    set({ modal: { open: false }, form: emptyForm }),

  setFormField: (field, value) =>
    set((s) => ({ form: { ...s.form, [field]: value } })),

  submitUser: async () => {
    const { modal, form, fetchUsers } = get();
    if (modal.user) {
      await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: modal.user.id, ...form }),
      });
    } else {
      await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    set({ modal: { open: false }, form: emptyForm });
    await fetchUsers();
  },

  deleteUser: async (id) => {
    if (!confirm("Yakin hapus user ini?")) return;
    await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    await get().fetchUsers();
  },
}));