"use client";

import { useState } from "react";
import { Search, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { useUsers, useDeleteUser } from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useUsers(page, search);
  const { mutate: deleteUser, isPending: deleting } = useDeleteUser();

  const users = data?.users ?? [];
  const totalPages = data?.totalPages ?? 1;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
        User Management
      </h2>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C4BCB3]" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="bg-white border border-[#C4BCB3]/60 rounded-none pl-9 pr-4 py-2 text-sm text-[#1A1A1A] w-full focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
          />
        </div>
      </div>

      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Name</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Email</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Role</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Registered</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase w-20">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80 hover:bg-[#C4BCB3]/10 transition-colors">
                  <td className="p-3 font-extrabold text-[#1A1A1A]">{u.name}</td>
                  <td className="p-3 text-[11px] text-[#1A1A1A]/50">{u.email}</td>
                  <td className="p-3">
                    <span
                      className={`text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                        u.role === "superadmin"
                          ? "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/50"
                          : "text-[#1A1A1A]/60 border-[#C4BCB3]/40"
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3 text-[11px] text-[#1A1A1A]/50">
                    {new Date(u.createdAt).toLocaleDateString("en-US")}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => setConfirmDelete(u.id)}
                      disabled={deleting}
                      className="text-[#C4BCB3] hover:text-red-500 transition-colors disabled:opacity-30"
                      title="Delete user"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && !isLoading && (
          <div className="py-12 text-center text-[#C4BCB3] text-xs font-medium">
            No users found
          </div>
        )}
        {isLoading && <Loading message="Loading users..." />}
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

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-extrabold text-[#D4AF37] tracking-[0.1em] uppercase mb-4">
              Confirm Delete
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 bg-[#C4BCB3]/20 hover:bg-[#C4BCB3]/30 text-[#1A1A1A] py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteUser(confirmDelete);
                  setConfirmDelete(null);
                }}
                disabled={deleting}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}