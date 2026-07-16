"use client";

import { useState } from "react";
import {
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit,
  X,
  Eye,
  EyeOff,
} from "lucide-react";
import { useUsers, useDeleteUser, useCreateUser, useUpdateUser } from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";
import AdminPortal from "@/components/admin/AdminPortal";

interface UserFormData {
  name: string;
  email: string;
  password: string;
  role: string;
}

const emptyForm: UserFormData = { name: "", email: "", password: "", role: "admin" };

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<{
    id: string;
    name: string;
    email: string;
    role: string;
  } | null>(null);
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");

  const { data, isLoading, isError, error, refetch } = useUsers(page, search);
  const { mutate: deleteUser, isPending: deleting } = useDeleteUser();
  const { mutateAsync: createUserAsync, isPending: creating } = useCreateUser();
  const { mutateAsync: updateUserAsync, isPending: updating } = useUpdateUser();

  const users = data?.users ?? [];
  const totalPages = data?.totalPages ?? 1;

  const openCreate = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (u: { id: string; name: string; email: string; role: string }) => {
    setEditingUser(u);
    setForm({ name: u.name, email: u.email, password: "", role: u.role });
    setFormError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async () => {
    setFormError("");

    if (!form.name.trim() || !form.email.trim()) {
      setFormError("Nama dan email wajib diisi.");
      return;
    }

    if (!editingUser && !form.password.trim()) {
      setFormError("Password wajib diisi untuk user baru.");
      return;
    }

    try {
      if (editingUser) {
        const data: { name: string; email: string; password?: string; role: string } = {
          name: form.name,
          email: form.email,
          role: form.role,
        };
        if (form.password.trim()) data.password = form.password;
        await updateUserAsync({ id: editingUser.id, data });
      } else {
        await createUserAsync({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        });
      }
      await refetch();
      closeModal();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
          User Management
        </h2>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C4A02E] text-white px-4 py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors"
        >
          <Plus size={14} /> Add User
        </button>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C4BCB3]" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="bg-white border border-[#C4BCB3]/60 rounded-none pl-9 pr-4 py-2 text-sm text-[#1A1A1A] w-full focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
          />
        </div>
      </div>

      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl shadow-sm overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Name</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Email</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Role</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Registered</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80 hover:bg-[#C4BCB3]/10 transition-colors"
                >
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
                    {new Date(u.createdAt).toLocaleDateString("id-ID")}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      {u.role !== "superadmin" && (
                        <button
                          onClick={() => openEdit(u)}
                          className="text-[#C4BCB3] hover:text-[#D4AF37] transition-colors"
                          title="Edit user"
                        >
                          <Edit size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => setConfirmDelete(u.id)}
                        disabled={deleting}
                        className="text-[#C4BCB3] hover:text-red-500 transition-colors disabled:opacity-30"
                        title="Delete user"
                      >
                        <Trash2 size={14} />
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
          {users.map((u) => (
            <div key={u.id} className="p-4 hover:bg-[#C4BCB3]/5 transition-colors">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-[#1A1A1A] text-sm truncate">{u.name}</p>
                  <p className="text-[10px] text-[#1A1A1A]/50 truncate">{u.email}</p>
                </div>
                <span
                  className={`shrink-0 text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                    u.role === "superadmin"
                      ? "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/50"
                      : "text-[#1A1A1A]/60 border-[#C4BCB3]/40"
                  }`}
                >
                  {u.role}
                </span>
              </div>
              <div className="text-xs text-[#1A1A1A]/50 mb-3">
                Registered: {new Date(u.createdAt).toLocaleDateString("id-ID")}
              </div>
              <div className="flex items-center gap-3">
                {u.role !== "superadmin" && (
                  <button
                    onClick={() => openEdit(u)}
                    className="flex items-center gap-1 text-[11px] font-extrabold text-[#D4AF37] uppercase tracking-[0.05em]"
                  >
                    <Edit size={13} /> Edit
                  </button>
                )}
                <button
                  onClick={() => setConfirmDelete(u.id)}
                  disabled={deleting}
                  className="flex items-center gap-1 text-[11px] font-extrabold text-red-500 uppercase tracking-[0.05em] disabled:opacity-30"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </div>
          ))}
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

      {/* Create / Edit Modal */}
      {modalOpen && (
        <AdminPortal>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end sm:items-center justify-center z-[100] p-0 sm:p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-t-xl sm:rounded-xl shadow-2xl p-4 sm:p-6 w-full max-w-full sm:max-w-md max-h-[92vh] sm:max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className="text-base sm:text-lg font-extrabold text-[#D4AF37] tracking-[0.1em] uppercase">
                {editingUser ? "Edit User" : "Add User"}
              </h3>
              <button
                onClick={closeModal}
                className="text-[#C4BCB3] hover:text-[#1A1A1A] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {formError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                {formError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1">
                  Password {!editingUser && "*"} {editingUser && "(biarkan kosong jika tidak diubah)"}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full border border-[#C4BCB3]/60 rounded-none px-3 py-2 pr-9 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#C4BCB3] hover:text-[#1A1A1A] transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1">
                  Role
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full border border-[#C4BCB3]/60 rounded-none px-3 py-2 text-sm text-[#1A1A1A] bg-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
                >
                  <option value="admin">Admin</option>
                  <option value="superadmin">Superadmin</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={closeModal}
                className="flex-1 bg-[#C4BCB3]/20 hover:bg-[#C4BCB3]/30 text-[#1A1A1A] py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={creating || updating}
                className="flex-1 bg-[#D4AF37] hover:bg-[#C4A02E] text-white py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase transition-colors disabled:opacity-50"
              >
                {creating || updating
                  ? "Saving..."
                  : editingUser
                  ? "Update"
                  : "Create"}
              </button>
            </div>
          </div>
        </div>
        </AdminPortal>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <AdminPortal>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-3 sm:p-4"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-xs sm:max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base sm:text-lg font-extrabold text-[#D4AF37] tracking-[0.1em] uppercase mb-3 sm:mb-4">
              Confirm Delete
            </h3>
            <p className="text-sm text-[#1A1A1A]/70 mb-6">
              Are you sure you want to delete this user? This action cannot be
              undone.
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
        </AdminPortal>
      )}
    </div>
  );
}
