"use client";

import { useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import {
  useBookings,
  useUpdateBookingStatus,
  statusColors,
  statusLabels,
  type Booking,
} from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";

const allStatuses = ["ALL", "PENDING_DP", "DP_CONFIRMED", "CONFIRMED", "COMPLETED", "CANCELLED"];

export default function BookingsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const { data, isLoading, isError, error } = useBookings(page, statusFilter, search);
  const { mutate: updateStatus, isPending: updating } = useUpdateBookingStatus();

  const bookings = data?.bookings ?? [];
  const totalPages = data?.totalPages ?? 1;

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
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Customer</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Booking</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Artist</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Status</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80 hover:bg-[#C4BCB3]/10 cursor-pointer transition-colors"
                  onClick={() => setSelectedBooking(b)}
                >
                  <td className="p-3">
                    <p className="font-extrabold text-[#1A1A1A]">{b.customerName}</p>
                    <p className="text-[10px] text-[#1A1A1A]/50">{b.customerEmail}</p>
                  </td>
                  <td className="p-3">
                    <p className="text-[11px]">
                      {new Date(b.date).toLocaleDateString("id-ID", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-[10px] text-[#1A1A1A]/50">{b.timeSlot}</p>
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
                    <select
                      value={b.status}
                      onChange={(e) => {
                        e.stopPropagation();
                        updateStatus({ id: b.id, status: e.target.value });
                      }}
                      onClick={(e) => e.stopPropagation()}
                      disabled={updating}
                      className="bg-white border border-[#C4BCB3]/60 rounded-none px-2 py-1 text-[11px] font-extrabold text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] transition-colors"
                    >
                      {allStatuses
                        .filter((s) => s !== "ALL")
                        .map((s) => (
                          <option key={s} value={s}>
                            {statusLabels[s]}
                          </option>
                        ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl p-6 w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase mb-4">
              Booking Details
            </h3>
            <div className="space-y-2 text-sm text-[#1A1A1A]/80">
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
                {selectedBooking.timeSlot}
              </p>
              <p>
                <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Artist:</span>{" "}
                {selectedBooking.artist?.name || "-"}
              </p>
              {selectedBooking.designDescription && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Description:</span>{" "}
                  {selectedBooking.designDescription}
                </p>
              )}
              {selectedBooking.placement && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Placement:</span>{" "}
                  {selectedBooking.placement}
                </p>
              )}
              {selectedBooking.size && (
                <p>
                  <span className="text-[#C4BCB3] text-[10px] font-extrabold tracking-[0.1em] uppercase">Size:</span>{" "}
                  {selectedBooking.size}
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
            </div>
            <button
              onClick={() => setSelectedBooking(null)}
              className="mt-6 w-full bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-extrabold uppercase tracking-[0.15em] py-3 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}