"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  AlertTriangle,
  ArrowLeft,
} from "lucide-react";

interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
  _count?: { portfolioItems: number };
}

export default function PortfolioCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<PortfolioCategory[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editing, setEditing] = useState<PortfolioCategory | null>(null);
  const [deleting, setDeleting] = useState<PortfolioCategory | null>(null);

  // Form state
  const [form, setForm] = useState({ name: "", slug: "" });
  const [saving, setSaving] = useState(false);
  const [deletingState, setDeletingState] = useState(false);
  const [error, setError] = useState("");

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/portfolio-categories");
      const data = await res.json();
      if (Array.isArray(data)) setCategories(data);
      else if (data.categories) setCategories(data.categories);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const generateSlug = (name: string) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

  const openCreate = () => {
    setEditing(null);
    setForm({ name: "", slug: "" });
    setError("");
    setModalOpen(true);
  };

  const openEdit = (cat: PortfolioCategory) => {
    setEditing(cat);
    setForm({ name: cat.name, slug: cat.slug });
    setError("");
    setModalOpen(true);
  };

  const openDelete = (cat: PortfolioCategory) => {
    setDeleting(cat);
    setDeleteModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      setError("Nama kategori wajib diisi");
      return;
    }
    setSaving(true);
    setError("");

    try {
      if (editing) {
        const res = await fetch("/api/admin/portfolio-categories", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editing.id,
            name: form.name.trim(),
            slug: form.slug.trim() || undefined,
          }),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Gagal mengupdate kategori");
        }
      } else {
        const res = await fetch("/api/admin/portfolio-categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            slug: form.slug.trim() || undefined,
          }),
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Gagal membuat kategori");
        }
      }
      setModalOpen(false);
      setEditing(null);
      setForm({ name: "", slug: "" });
      fetchCategories();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setDeletingState(true);
    try {
      const res = await fetch("/api/admin/portfolio-categories", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: deleting.id }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Gagal menghapus kategori");
      }
      setDeleteModalOpen(false);
      setDeleting(null);
      fetchCategories();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setDeletingState(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="w-9 h-9 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-all"
            title="Kembali"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="text-2xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
              Kategori Portofolio
            </h1>
            <p className="text-[11px] text-[#1A1A1A]/40 mt-1 tracking-[0.05em]">
              Kelola kategori portofolio
            </p>
          </div>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-black text-[11px] font-extrabold tracking-[0.1em] uppercase hover:bg-[#c4a22e] transition-colors"
        >
          <Plus size={14} />
          Tambah Kategori
        </button>
      </div>

      {/* Table & Card View */}
      {loading ? (
        <div className="text-center py-16 text-[11px] text-[#1A1A1A]/30 tracking-[0.05em] uppercase">
          Memuat...
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-16 border border-[#C4BCB3]/20 rounded-lg">
          <p className="text-[11px] text-[#1A1A1A]/30 tracking-[0.05em] uppercase">
            Belum ada kategori portofolio
          </p>
        </div>
      ) : (
        <div className="border border-[#C4BCB3]/20 overflow-hidden rounded-xl bg-white shadow-sm">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#C4BCB3]/20 bg-[#f5f3f0]/50">
                  <th className="text-left p-4 text-[10px] font-extrabold text-[#1A1A1A]/40 tracking-[0.1em] uppercase">
                    Nama
                  </th>
                  <th className="text-left p-4 text-[10px] font-extrabold text-[#1A1A1A]/40 tracking-[0.1em] uppercase">
                    Slug
                  </th>
                  <th className="text-left p-4 text-[10px] font-extrabold text-[#1A1A1A]/40 tracking-[0.1em] uppercase">
                    Portofolio
                  </th>
                  <th className="text-right p-4 text-[10px] font-extrabold text-[#1A1A1A]/40 tracking-[0.1em] uppercase">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="border-b border-[#C4BCB3]/10 hover:bg-[#f5f3f0]/30 transition-colors"
                  >
                    <td className="p-4 text-sm text-[#1A1A1A] font-semibold">
                      {cat.name}
                    </td>
                    <td className="p-4 text-[11px] text-[#1A1A1A]/50 font-mono">
                      {cat.slug}
                    </td>
                    <td className="p-4 text-[11px] text-[#1A1A1A]/40">
                      {cat._count?.portfolioItems ?? 0}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex gap-1 justify-end">
                        <button
                          onClick={() => openEdit(cat)}
                          className="p-2 text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-all"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => openDelete(cat)}
                          className="p-2 text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="Hapus"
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
            {categories.map((cat) => (
              <div key={cat.id} className="p-4 hover:bg-[#f5f3f0]/30 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-[#1A1A1A] text-sm">{cat.name}</p>
                    <p className="text-[11px] text-[#1A1A1A]/50 font-mono mt-0.5">{cat.slug}</p>
                    <span className="inline-block mt-1.5 text-[10px] font-extrabold text-[#1A1A1A]/30 tracking-[0.05em] uppercase bg-[#f5f3f0] px-2 py-0.5 rounded-full">
                      {cat._count?.portfolioItems ?? 0} Portofolio
                    </span>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button
                      onClick={() => openEdit(cat)}
                      className="p-2 text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-all"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => openDelete(cat)}
                      className="p-2 text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      title="Hapus"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => {
            setModalOpen(false);
            setEditing(null);
            setError("");
          }}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
                {editing ? "Edit Kategori" : "Tambah Kategori"}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  setEditing(null);
                  setError("");
                }}
                className="w-7 h-7 flex items-center justify-center text-[#1A1A1A]/30 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 mb-3">
                <AlertTriangle size={14} />
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
                  Nama Kategori
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({
                      name: val,
                      slug: editing ? form.slug : generateSlug(val),
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSave();
                    }
                  }}
                  autoFocus
                  className="w-full border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                  placeholder="Contoh: Traditional"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
                  Slug
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: e.target.value })
                  }
                  className="w-full border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                  placeholder="Auto-generated dari nama"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setEditing(null);
                    setError("");
                  }}
                  disabled={saving}
                  className="flex-1 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving || !form.name.trim()}
                  className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-[#D4AF37] hover:bg-[#c4a22e] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Menyimpan...
                    </>
                  ) : editing ? (
                    "Update"
                  ) : (
                    "Simpan"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && deleting && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => {
            setDeleteModalOpen(false);
            setDeleting(null);
          }}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center text-red-500">
                <AlertTriangle size={18} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
                  Hapus Kategori
                </h3>
                <p className="text-[11px] text-[#1A1A1A]/50 mt-0.5">
                  Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
            </div>

            <p className="text-sm text-[#1A1A1A] mb-1">
              Anda yakin ingin menghapus kategori{" "}
              <strong className="text-[#D4AF37]">{deleting.name}</strong>?
            </p>
            {deleting._count?.portfolioItems ? (
              <p className="text-[11px] text-red-500 mb-4">
                Kategori ini memiliki {deleting._count.portfolioItems} portofolio terkait.
                Menghapus kategori akan melepas relasi portofolio.
              </p>
            ) : (
              <p className="text-[11px] text-[#1A1A1A]/40 mb-4">
                Kategori ini tidak memiliki portofolio terkait.
              </p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setDeleteModalOpen(false);
                  setDeleting(null);
                }}
                disabled={deletingState}
                className="flex-1 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deletingState}
                className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {deletingState ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Menghapus...
                  </>
                ) : (
                  "Hapus"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}