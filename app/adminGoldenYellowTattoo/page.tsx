"use client";

import {
  CalendarCheck, Clock, CheckCircle, TrendingUp, XCircle, Users,
} from "lucide-react";
import { useDashboard, statusColors, statusLabels } from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDashboard();

  const analytics = data?.analytics;
  const recentBookings = data?.recentBookings ?? [];

  const cards = analytics
    ? [
        { label: "Total Booking", value: analytics.totalBookings, icon: CalendarCheck },
        { label: "Pending DP", value: analytics.pendingBookings, icon: Clock },
        { label: "Confirmed", value: analytics.confirmedBookings, icon: CheckCircle },
        { label: "Completed", value: analytics.completedBookings, icon: TrendingUp },
        { label: "Cancelled", value: analytics.cancelledBookings, icon: XCircle },
        { label: "This Month", value: analytics.thisMonthBookings, icon: Users },
      ]
    : [];

  if (isLoading) {
    return <Loading message="Loading dashboard..." />;
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-96 text-red-500 text-sm">
        Failed to load dashboard: {error instanceof Error ? error.message : "Error"}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
        Dashboard
      </h2>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white border border-[#C4BCB3]/40 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-2">
              <card.icon size={16} className="text-[#D4AF37]" />
              <span className="text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase">
                {card.label}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-[#1A1A1A]">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-extrabold text-[#1A1A1A]/70 tracking-[0.1em] uppercase mb-4">
          Recent Bookings
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="pb-2 font-extrabold text-[10px] tracking-[0.1em] uppercase">Customer</th>
                <th className="pb-2 font-extrabold text-[10px] tracking-[0.1em] uppercase">Date</th>
                <th className="pb-2 font-extrabold text-[10px] tracking-[0.1em] uppercase">Artist</th>
                <th className="pb-2 font-extrabold text-[10px] tracking-[0.1em] uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((b) => (
                <tr key={b.id} className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80">
                  <td className="py-2.5">{b.customerName}</td>
                  <td className="py-2.5">
                    {new Date(b.date).toLocaleDateString("en-US")} - {b.timeSlot}
                  </td>
                  <td className="py-2.5">{b.artist?.name || "-"}</td>
                  <td className="py-2.5">
                    <span className={`text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${statusColors[b.status] || ""}`}>
                      {statusLabels[b.status] || b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentBookings.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[#1A1A1A]/40 text-xs">
                    No bookings yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}