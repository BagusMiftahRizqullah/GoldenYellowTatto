"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  FolderOpen,
  AlertTriangle,
} from "lucide-react";
import Image from "next/image";
import MediaLibrary from "@/components/admin/MediaLibrary";
import AdminPortal from "@/components/admin/AdminPortal";
import { toProxyUrl } from "@/lib/media-utils";
import {
  useStudioPhotos,
  useCreateStudioPhoto,
  useUpdateStudioPhoto,
  useDeleteStudioPhoto,
  type StudioPhoto,
} from "@/hooks/useAdminQueries";

function generatePageRange(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | "ellipsis")[] = [1];

  if (current > 3) pages.push("ellipsis");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push("ellipsis");

  if (total > 1) pages.push(total);

  return pages;
}

export default function StudioPhotosPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const { data: photoData, isLoading: loading } = useStudioPhotos({
    page,
    limit,
    search: search || undefined,
  });

  const photos: StudioPhoto[] = photoData?.studioPhotos ?? [];
  const totalPages = photoData?.totalPages ?? 1;
  const total = photoData?.total ?? 0;

  const createMutation = useCreateStudioPhoto();
  const updateMutation = useUpdateStudioPhoto();
  const deleteMutation = useDeleteStudioPhoto();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<StudioPhoto | null>(null);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formAlt, setFormAlt] = useState("");
  const [formOrder, setFormOrder] = useState(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formError, setFormError] = useState("");

  const resetForm = () => {
    setFormTitle("");
    setFormImageUrl("");
    setFormAlt("");
    setFormOrder(0);
    setEditingId(null);
    setFormError("");
    setEditMode(false);
  };

  const handleCreate = () => {
    resetForm();
    setShowModal(true);
  };

  const handleEdit = (photo: StudioPhoto) => {
    setFormTitle(photo.title ?? "");
    setFormImageUrl(photo.imageUrl ?? "");
    setFormAlt(photo.alt ?? "");
    setFormOrder(photo.order ?? 0);
    setEditingId(photo.id);
    setEditMode(true);
    setShowModal(true);
  };

  const handleDeleteClick = (photo: StudioPhoto) => {
    setDeleteTarget(photo);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeletingId(deleteTarget.id);
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setDeleteConfirmOpen(false);
      setDeleteTarget(null);
    } catch {
      setFormError("Failed to delete the studio photo.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!formImageUrl.trim()) {
      setFormError("An image URL is required.");
      return;
    }

    try {
      if (editMode && editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          title: formTitle.trim() || null,
          imageUrl: formImageUrl.trim(),
          alt: formAlt.trim() || null,
          order: formOrder,
        });
      } else {
        await createMutation.mutateAsync({
          title: formTitle.trim() || null,
          imageUrl: formImageUrl.trim(),
          alt: formAlt.trim() || null,
          order: formOrder,
        });
      }
      setShowModal(false);
      resetForm();
    } catch {
      setFormError("Failed to save the studio photo.");
    }
  };

  const handleMediaSelect = (url: string) => {
    setFormImageUrl(url);
    setShowMediaLibrary(false);
  };

  const saving = createMutation.isPending || updateMutation.isPending;
  const deleting = deleteMutation.isPending;

  const pageRange = generatePageRange(page, totalPages);

  const showingFrom = total === 0 ? 0 : (page - 1) * limit + 1;
  const showingTo = Math.min(page * limit, total);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
            Studio Photos
          </h1>
          <p className="text-[11px] text-[#1A1A1A]/40 mt-1 tracking-[0.05em]">
            Manage the studio photos displayed on the public Studio page.
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-black text-[11px] font-extrabold tracking-[0.1em] uppercase hover:bg-[#c4a22e] transition-colors"
        >
          <Plus size={16} />
          Add Photo
        </button>
      </div>

      {/* Search & Limit */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30"
          />
          <input
            type="text"
            placeholder="Search by title..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-9 pr-4 py-2.5 text-[11px] bg-white border border-[#C4BCB3]/40 rounded-lg focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
          />
        </div>
      </div>

      {/* Table & Card View */}
      <div className="border border-[#C4BCB3]/20 overflow-hidden rounded-xl bg-white shadow-sm">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#C4BCB3]/10 bg-[#f5f3f0]/50">
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40 w-12">
                  #
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Photo
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Title
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Alt Text
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40 text-center w-20">
                  Urutan
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40 w-24">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <Loader2
                      size={20}
                      className="animate-spin mx-auto text-[#D4AF37]"
                    />
                    <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                      Loading data...
                    </p>
                  </td>
                </tr>
              ) : photos.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <ImageIcon
                      size={32}
                      className="mx-auto text-[#1A1A1A]/15"
                    />
                    <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                      No studio photos yet
                    </p>
                    <button
                      onClick={handleCreate}
                      className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#D4AF37] hover:text-[#c4a22e] transition-all"
                    >
                      + Add Photo
                    </button>
                  </td>
                </tr>
              ) : (
                photos.map((photo, idx) => (
                  <tr
                    key={photo.id}
                    className="border-b border-[#C4BCB3]/10 hover:bg-[#f5f3f0]/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-[11px] text-[#1A1A1A]/40">
                      {(page - 1) * limit + idx + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-14 h-14 rounded-lg border border-[#C4BCB3]/20 overflow-hidden bg-[#f5f3f0]/50 relative shrink-0">
                        {photo.imageUrl ? (
                          <Image
                            src={toProxyUrl(photo.imageUrl)}
                            alt={photo.alt ?? photo.title ?? "Studio photo"}
                            fill
                            sizes="56px"
                            className="object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon size={18} className="text-[#1A1A1A]/25" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] font-semibold text-[#1A1A1A] max-w-[200px] truncate">
                      {photo.title || (
                        <span className="text-[#1A1A1A]/30 italic">Untitled</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-[11px] text-[#1A1A1A]/50 max-w-[200px] truncate">
                      {photo.alt || "—"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-block px-2.5 py-1 text-[10px] font-extrabold rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                        {photo.order ?? 0}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEdit(photo)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(photo)}
                          disabled={deletingId === photo.id}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
                          title="Delete"
                        >
                          {deletingId === photo.id ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Trash2 size={14} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden divide-y divide-[#C4BCB3]/10">
          {loading ? (
            <div className="px-4 py-12 text-center">
              <Loader2
                size={20}
                className="animate-spin mx-auto text-[#D4AF37]"
              />
              <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                Loading data...
              </p>
            </div>
          ) : photos.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <ImageIcon size={32} className="mx-auto text-[#1A1A1A]/15" />
              <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                No studio photos yet
              </p>
              <button
                onClick={handleCreate}
                className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#D4AF37] hover:text-[#c4a22e] transition-all"
              >
                + Add Photo
              </button>
            </div>
          ) : (
            photos.map((photo) => (
              <div
                key={photo.id}
                className="p-3 sm:p-4 hover:bg-[#f5f3f0]/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg border border-[#C4BCB3]/20 overflow-hidden bg-[#f5f3f0]/50 relative shrink-0">
                    {photo.imageUrl ? (
                      <Image
                        src={toProxyUrl(photo.imageUrl)}
                        alt={photo.alt ?? photo.title ?? "Studio photo"}
                        fill
                        sizes="64px"
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon size={18} className="text-[#1A1A1A]/25" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-extrabold text-[#1A1A1A] text-sm truncate">
                        {photo.title || (
                          <span className="text-[#1A1A1A]/30 italic font-normal">Untitled</span>
                        )}
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleEdit(photo)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(photo)}
                          disabled={deletingId === photo.id}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
                        >
                          {deletingId === photo.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Trash2 size={13} />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className="inline-block px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                        Urutan: {photo.order ?? 0}
                      </span>
                      {photo.alt && (
                        <span className="text-[10px] text-[#1A1A1A]/50 line-clamp-1">
                          {photo.alt}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination + Info + Limit Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3 border-t border-[#C4BCB3]/10 bg-[#f5f3f0]/30">
          {/* Info tampilan */}
          <div className="flex items-center gap-3">
            <p className="text-[10px] text-[#1A1A1A]/40 whitespace-nowrap">
              {total === 0
                ? "No data"
                : `Showing ${showingFrom}–${showingTo} of ${total} photos`}
            </p>

            {/* Limit selector */}
            <div className="flex items-center gap-1.5">
              <label className="text-[10px] text-[#1A1A1A]/40">per page:</label>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className="px-2 py-1 text-[10px] bg-white border border-[#C4BCB3]/30 rounded-md focus:outline-none focus:border-[#D4AF37] text-[#1A1A1A]"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>

          {/* Page navigation buttons shown only when there is more than one page */}
          {totalPages > 1 && (
            <div className="flex items-center gap-1 self-end sm:self-auto">
              {/* Prev */}
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#D4AF37]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} />
              </button>

              {/* Page numbers and ellipsis */}
              {pageRange.map((item, i) =>
                item === "ellipsis" ? (
                  <span
                    key={`ellipsis-${i}`}
                    className="w-8 h-8 flex items-center justify-center text-[10px] text-[#1A1A1A]/30"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPage(item)}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-extrabold transition-all ${
                      item === page
                        ? "bg-[#D4AF37] text-black"
                        : "text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#D4AF37]/10"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              {/* Next */}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#D4AF37]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Modal Add / Edit */}
      {showModal && (
        <AdminPortal>
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4"
            onClick={() => {
              setShowModal(false);
              resetForm();
            }}
          >
            <div
              className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-md max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-[#C4BCB3]/10">
                <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
                  {editMode ? "Edit Studio Photo" : "Add Studio Photo"}
                </h3>
                <button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="w-7 h-7 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="px-4 sm:px-5 py-3 sm:py-4 space-y-3 sm:space-y-4">
                {formError && (
                  <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600">
                    <AlertTriangle size={14} />
                    {formError}
                  </div>
                )}

                {/* Title */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Title (optional)
                  </label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Enter a photo title..."
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Image URL <span className="text-red-400">*</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formImageUrl}
                      onChange={(e) => setFormImageUrl(e.target.value)}
                      placeholder="Image URL from the media library..."
                      className="flex-1 px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowMediaLibrary(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-[#D4AF37]/10 text-[#D4AF37] text-[11px] font-extrabold uppercase tracking-[0.05em] rounded-none hover:bg-[#D4AF37]/20 transition-all border border-[#D4AF37]/30 shrink-0"
                    >
                      <FolderOpen size={14} />
                      Pustaka
                    </button>
                  </div>
                  {/* Preview */}
                  {(() => {
                    const proxyUrl = toProxyUrl(formImageUrl);
                    return proxyUrl ? (
                      <div className="mt-2 w-full h-32 rounded-lg border border-[#C4BCB3]/20 overflow-hidden bg-[#f5f3f0]/50 relative">
                        <Image
                          src={proxyUrl}
                          alt="Preview"
                          fill
                          sizes="400px"
                          className="object-cover"
                          unoptimized
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                      </div>
                    ) : null;
                  })()}
                </div>

                {/* Alt Text */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Alt Text (optional)
                  </label>
                  <input
                    type="text"
                    value={formAlt}
                    onChange={(e) => setFormAlt(e.target.value)}
                    placeholder="Alternative description for the image..."
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
                  />
                </div>

                {/* Urutan */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Urutan
                  </label>
                  <input
                    type="number"
                    value={formOrder}
                    onChange={(e) => setFormOrder(Number(e.target.value))}
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-2 px-4 sm:px-5 py-3 sm:py-4 border-t border-[#C4BCB3]/10">
                <button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#D4AF37] text-black text-[11px] font-extrabold uppercase tracking-[0.1em] hover:bg-[#c4a22e] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : null}
                  {editMode ? "Save" : "Add"}
                </button>
              </div>
            </div>
          </div>
        </AdminPortal>
      )}

      {/* Modal Konfirmasi Delete */}
      {deleteConfirmOpen && deleteTarget && (
        <AdminPortal>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[90] p-4"
            onClick={() => {
              setDeleteConfirmOpen(false);
              setDeleteTarget(null);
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
                    Delete Studio Photo
                  </h3>
                  <p className="text-[11px] text-[#1A1A1A]/50 mt-0.5">
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#1A1A1A] mb-4">
                Are you sure you want to delete{" "}
                <strong className="text-[#D4AF37]">
                  {deleteTarget.title || "this photo"}
                </strong>
                ?
              </p>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmOpen(false);
                    setDeleteTarget(null);
                  }}
                  disabled={deleting}
                  className="flex-1 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteConfirm}
                  disabled={deleting}
                  className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {deleting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </div>
          </div>
        </AdminPortal>
      )}

      {/* Media Library — dibungkus AdminPortal agar tampil di atas modal */}
      {showMediaLibrary && (
        <AdminPortal>
          <MediaLibrary
            open={showMediaLibrary}
            onClose={() => setShowMediaLibrary(false)}
            onSelect={(url: string) => handleMediaSelect(url)}
            title="Choose Studio Image"
            defaultPrefix="studio/"
          />
        </AdminPortal>
      )}
    </div>
  );
}
