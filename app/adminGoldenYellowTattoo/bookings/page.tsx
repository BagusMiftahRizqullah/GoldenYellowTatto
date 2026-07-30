"use client";

import { useState, useEffect } from "react";
import { Search, ChevronLeft, ChevronRight, Pencil, MessageCircle } from "lucide-react";
import {
  useBookings,
  useUpdateBooking,
  useSendWAReminder,
  useArtists,
  statusColors,
  statusLabels,
  type Booking,
} from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";
import AdminPortal from "@/components/admin/AdminPortal";
import { toProxyUrl } from "@/lib/media-utils";
import { formatRupiah } from "@/lib/booking-deposit";

const allStatuses = ["ALL", "PENDING_DP", "DP_CONFIRMED", "CONFIRMED", "COMPLETED", "CANCELLED"];
const editStatuses = allStatuses.filter((s) => s !== "ALL");

export default function BookingsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);

  // Detail modal
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Edit modal
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [editForm, setEditForm] = useState<Record<string, string>>({});

  const { data, isLoading, isError, error } = useBookings(page, statusFilter, search);
  const { mutate: updateBooking, isPending: savingEdit } = useUpdateBooking();
  const { mutate: sendWA, isPending: sendingWA } = useSendWAReminder();
  const { data: artists = [] } = useArtists();

  const bookings = data?.bookings ?? [];
  const totalPages = data?.totalPages ?? 1;

  const openEditModal = (b: Booking) => {
    setEditingBooking(b);
    const bAny = b as unknown as Record<string, unknown>;
    setEditForm({
      customerName: b.customerName || "",
      customerEmail: b.customerEmail || "",
      phone: b.phone || "",
      artistId: b.artist?.id || "",
      date: b.date ? new Date(b.date).toISOString().split("T")[0] : "",
      slotTime: b.slotTime || "",
      style: (bAny.style as string) || "",
      placement: (bAny.placement as string) || "",
      details: (bAny.details as string) || "",
      dpAmount: String(bAny.dpAmount ?? ""),
      status: b.status || "",
    });
  };

  const handleEditChange = (field: string, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveEdit = () => {
    if (!editingBooking) return;

    const data: Record<string, unknown> = {};

    Object.entries(editForm).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        data[key] = value;
      }
    });

    updateBooking(
      { id: editingBooking.id, data },
      {
        onSuccess: () => {
          setEditingBooking(null);
        },
      }
    );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
        Booking Management
      </h2>

      <div className="flex flex-wrap gap-2 md:gap-3 items-center">
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C4BCB3]" />
          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="bg-white border border-[#C4BCB3]/60 rounded-none pl-9 pr-4 py-2 text-sm text-[#1A1A1A] w-full focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          {allStatuses.map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`text-[10px] font-extrabold tracking-[0.1em] uppercase px-2.5 md:px-3 py-1.5 rounded-none border transition-colors whitespace-nowrap ${
                statusFilter === s
                  ? "bg-[#D4AF37] text-white border-[#D4AF37]"
                  : "text-[#1A1A1A]/60 border-[#C4BCB3]/40 hover:border-[#D4AF37] hover:text-[#1A1A1A]"
              }`}
            >
              {s === "ALL" ? "All" : statusLabels[s] || s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl shadow-sm overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Customer</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Date</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Time</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Artist</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Status</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80 hover:bg-[#C4BCB3]/10 transition-colors"
                >
                  <td
                    className="p-3 cursor-pointer"
                    onClick={() => setSelectedBooking(b)}
                  >
                    <p className="font-extrabold text-[#1A1A1A]">{b.customerName}</p>
                    <p className="text-[10px] text-[#1A1A1A]/50">{b.customerEmail}</p>
                  </td>
                  <td className="p-3">
                    <p className="text-[11px]">
                      {new Date(b.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </td>
                  <td className="p-3">
                    <p className="text-[11px] font-bold">{b.slotTime}</p>
                  </td>
                  <td className="p-3 text-[11px]">{b.artist?.name || "-"}</td>
                  <td className="p-3">
                    <span
                      className={`text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                        statusColors[b.status] || ""
                      }`}
                    >
                      {statusLabels[b.status] || b.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditModal(b)}
                        className="flex items-center justify-center gap-1 w-[66px] h-8 text-[11px] font-extrabold text-[#D4AF37] border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white uppercase tracking-[0.05em] transition-colors"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          sendWA(
                            { id: b.id },
                            {
                              onSuccess: (data: { success?: boolean; waUrl?: string; message?: string; via?: string }) => {
                                if (data.waUrl) {
                                  window.open(data.waUrl, "_blank");
                                }
                              },
                            }
                          );
                        }}
                        disabled={sendingWA}
                        className="flex items-center justify-center gap-1 w-[66px] h-8 text-[11px] font-extrabold text-[#25D366] border border-[#25D366] hover:bg-[#25D366] hover:text-white uppercase tracking-[0.05em] transition-colors"
                        title="Send WA reminder"
                      >
                        <MessageCircle size={13} />
                        WA
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden divide-y divide-[#C4BCB3]/20">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="p-4 hover:bg-[#C4BCB3]/5 transition-colors cursor-pointer"
              onClick={() => setSelectedBooking(b)}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-[#1A1A1A] text-sm truncate">
                    {b.customerName}
                  </p>
                  <p className="text-[10px] text-[#1A1A1A]/50 truncate">
                    {b.customerEmail}
                  </p>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                    statusColors[b.status] || ""
                  }`}
                >
                  {statusLabels[b.status] || b.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#1A1A1A]/70 mb-3">
                <div>
                  <span className="text-[10px] text-[#C4BCB3] font-extrabold uppercase tracking-[0.05em]">
                    Date
                  </span>
                  <p className="text-[11px]">
                    {new Date(b.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-[#C4BCB3] font-extrabold uppercase tracking-[0.05em]">
                    Time
                  </span>
                  <p className="text-[11px] font-bold">{b.slotTime}</p>
                </div>
                <div>
                  <span className="text-[10px] text-[#C4BCB3] font-extrabold uppercase tracking-[0.05em]">
                    Artist
                  </span>
                  <p className="text-[11px]">{b.artist?.name || "-"}</p>
                </div>
              </div>
              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => openEditModal(b)}
                  className="flex items-center justify-center gap-1 flex-1 h-8 text-[11px] font-extrabold text-[#D4AF37] border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white uppercase tracking-[0.05em] transition-colors"
                >
                  <Pencil size={13} />
                  Edit
                </button>
                <button
                  onClick={() => {
                    sendWA(
                      { id: b.id },
                      {
                        onSuccess: (data: { success?: boolean; waUrl?: string; message?: string; via?: string }) => {
                          if (data.waUrl) {
                            window.open(data.waUrl, "_blank");
                          }
                        },
                      }
                    );
                  }}
                  disabled={sendingWA}
                  className="flex items-center justify-center gap-1 flex-1 h-8 text-[11px] font-extrabold text-[#25D366] border border-[#25D366] hover:bg-[#25D366] hover:text-white uppercase tracking-[0.05em] transition-colors"
                  title="Send WA reminder"
                >
                  <MessageCircle size={13} />
                  WA
                </button>
              </div>
            </div>
          ))}
        </div>

        {bookings.length === 0 && !isLoading && (
          <div className="py-12 text-center text-[#C4BCB3] text-xs font-medium">
            No bookings found
          </div>
        )}
        {isLoading && <Loading message="Loading bookings..." />}
        {isError && (
          <div className="py-6 text-center text-red-500 text-sm">
            Error: {error instanceof Error ? error.message : "Error"}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="p-1.5 border border-[#C4BCB3]/40 text-[#1A1A1A]/50 hover:text-[#1A1A1A] disabled:opacity-30 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.05em] uppercase">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="p-1.5 border border-[#C4BCB3]/40 text-[#1A1A1A]/50 hover:text-[#1A1A1A] disabled:opacity-30 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedBooking && (
        <AdminPortal>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-3 sm:p-4"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-sm sm:max-w-md lg:max-w-lg max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase mb-3 sm:mb-4">
              Booking Details
            </h3>
            <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-[#1A1A1A]/80">
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Name:</span>{" "}
                {selectedBooking.customerName}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Email:</span>{" "}
                {selectedBooking.customerEmail}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Phone:</span>{" "}
                {selectedBooking.phone}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Date:</span>{" "}
                {new Date(selectedBooking.date).toLocaleDateString("en-US")}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Time:</span>{" "}
                {selectedBooking.slotTime}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Artist:</span>{" "}
                {selectedBooking.artist?.name || "-"}
              </p>
              {(selectedBooking as unknown as Record<string, unknown>).style && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Style:</span>{" "}
                  {(selectedBooking as unknown as Record<string, unknown>).style as string}
                </p>
              )}
              {(selectedBooking as unknown as Record<string, unknown>).placement && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Placement:</span>{" "}
                  {(selectedBooking as unknown as Record<string, unknown>).placement as string}
                </p>
              )}
              {selectedBooking.sizeLabel && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Size / Coverage:</span>{" "}
                  {selectedBooking.sizeLabel}
                </p>
              )}
              {selectedBooking.dpAmount !== undefined && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Required DP:</span>{" "}
                  {formatRupiah(selectedBooking.dpAmount)}
                </p>
              )}
              {(selectedBooking as unknown as Record<string, unknown>).details && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Details:</span>{" "}
                  {(selectedBooking as unknown as Record<string, unknown>).details as string}
                </p>
              )}
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Status:</span>{" "}
                {statusLabels[selectedBooking.status]}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Google Event ID:</span>{" "}
                {selectedBooking.eventId || "-"}
              </p>
              {selectedBooking.referenceImage && (
                <div>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase block mb-1">
                    Reference Image:
                  </span>
                  <img
                    src={toProxyUrl(selectedBooking.referenceImage) || selectedBooking.referenceImage}
                    alt="Reference"
                    width={640}
                    height={384}
                    className="w-full max-h-48 object-cover rounded border border-[#C4BCB3]/30 cursor-pointer"
                    loading="lazy"
                    decoding="async"
                    onClick={() => window.open(toProxyUrl(selectedBooking.referenceImage) || selectedBooking.referenceImage!, "_blank")}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              )}
              {selectedBooking.dpProofUrl && (
                <div>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase block mb-1">
                    Deposit Payment Proof:
                  </span>
                  <img
                    src={toProxyUrl(selectedBooking.dpProofUrl) || selectedBooking.dpProofUrl}
                    alt="DP Proof"
                    width={640}
                    height={384}
                    className="w-full max-h-48 object-cover rounded border border-[#C4BCB3]/30 cursor-pointer"
                    loading="lazy"
                    decoding="async"
                    onClick={() => window.open(toProxyUrl(selectedBooking.dpProofUrl) || selectedBooking.dpProofUrl!, "_blank")}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>
            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
        </AdminPortal>
      )}

      {/* Edit Modal */}
      {editingBooking && (
        <AdminPortal>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-[100] p-0 sm:p-4"
          onClick={() => setEditingBooking(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-t-xl sm:rounded-xl lg:rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-full sm:max-w-md lg:max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase mb-3 sm:mb-4">
              Edit Booking — {editingBooking.customerName}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {/* Customer Name */}
              <div className="col-span-2">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={editForm.customerName || ""}
                  onChange={(e) => handleEditChange("customerName", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                />
              </div>

              {/* Customer Email */}
              <div className="col-span-2">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={editForm.customerEmail || ""}
                  onChange={(e) => handleEditChange("customerEmail", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                />
              </div>

              {/* Phone */}
              <div className="col-span-2">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={editForm.phone || ""}
                  onChange={(e) => handleEditChange("phone", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                />
              </div>

              {/* Date */}
              <div className="col-span-1 sm:col-span-1">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={editForm.date || ""}
                  onChange={(e) => handleEditChange("date", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                />
              </div>

              {/* Slot Time */}
              <div className="col-span-1 sm:col-span-1">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Slot Time
                </label>
                <input
                  type="time"
                  value={editForm.slotTime || ""}
                  onChange={(e) => handleEditChange("slotTime", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                />
              </div>

              {/* Artist */}
              <div className="col-span-1 sm:col-span-1">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Artist
                </label>
                <select
                  value={editForm.artistId || ""}
                  onChange={(e) => handleEditChange("artistId", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                >
                  <option value="">-- Select Artist --</option>
                  {artists.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
              </div>

              {/* Status */}
              <div className="col-span-1 sm:col-span-1">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Status
                </label>
                <select
                  value={editForm.status || ""}
                  onChange={(e) => handleEditChange("status", e.target.value)}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                >
                  {editStatuses.map((s) => (
                    <option key={s} value={s}>{statusLabels[s]}</option>
                  ))}
                </select>
              </div>

              {/* Style */}
              <div>
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Style
                </label>
                <input
                  type="text"
                  value={editForm.style || ""}
                  onChange={(e) => handleEditChange("style", e.target.value)}
                  placeholder="e.g. Realism, Traditional"
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
                />
              </div>

              {/* Placement */}
              <div>
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Placement
                </label>
                <input
                  type="text"
                  value={editForm.placement || ""}
                  onChange={(e) => handleEditChange("placement", e.target.value)}
                  placeholder="e.g. Arm, Back"
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
                />
              </div>

              {/* DP Amount */}
              <div>
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  DP Amount (IDR)
                </label>
                <input
                  type="number"
                  value={editForm.dpAmount || ""}
                  onChange={(e) => handleEditChange("dpAmount", e.target.value)}
                  placeholder="100000"
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
                />
              </div>

              {/* Details */}
              <div className="col-span-2">
                <label className="block text-[10px] font-extrabold text-[#C4BCB3] uppercase tracking-[0.1em] mb-1">
                  Details / Notes
                </label>
                <textarea
                  value={editForm.details || ""}
                  onChange={(e) => handleEditChange("details", e.target.value)}
                  placeholder="Design details, notes, etc."
                  rows={2}
                  className="w-full bg-white border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors resize-none"
                />
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSaveEdit}
                disabled={savingEdit}
                className="flex-1 bg-[#D4AF37] hover:bg-[#b8960f] text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 transition-colors disabled:opacity-50"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
              <button
                onClick={() => setEditingBooking(null)}
                className="flex-1 bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
        </AdminPortal>
      )}
    </div>
  );
}
