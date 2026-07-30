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
  usePortfolios,
  useCreatePortfolio,
  useUpdatePortfolio,
  useDeletePortfolio,
  useArtists,
  usePortfolioCategories,
  type PortfolioItem,
  type Artist,
  type PortfolioCategory,
} from "@/hooks/useAdminQueries";

/** Hasilkan array nomor page dengan ellipsis */
function generatePageRange(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [];

  // Selalu tampilkan page 1
  pages.push(1);

  if (current > 3) {
    pages.push("ellipsis");
  }

  // Page di sekitar current
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push("ellipsis");
  }

  // Selalu tampilkan page terakhir
  if (total > 1) {
    pages.push(total);
  }

  return pages;
}

export default function PortfoliosPage() {
  const [search, setSearch] = useState("");
  const [categorySlug, setCategorySlug] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const {
    data: portfolioData,
    isLoading: loading,
  } = usePortfolios({
    page,
    limit,
    search: search || undefined,
    category: categorySlug || undefined,
  });

  const portfolios: PortfolioItem[] = portfolioData?.portfolios ?? [];
  const totalPages = portfolioData?.totalPages ?? 1;
  const total = portfolioData?.total ?? 0;
  const { data: artists = [] } = useArtists();
  const { data: categories = [] } = usePortfolioCategories();

  const createMutation = useCreatePortfolio();
  const updateMutation = useUpdatePortfolio();
  const deleteMutation = useDeletePortfolio();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<PortfolioItem | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formImage, setFormImage] = useState("");
  const [formCategoryId, setFormCategoryId] = useState("");
  const [formArtistId, setFormArtistId] = useState("");
  const [formId, setFormId] = useState("");
  const [formError, setFormError] = useState("");
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  const saving = createMutation.isPending || updateMutation.isPending;
  const deleting = deleteMutation.isPending;

  const pageRange = generatePageRange(page, totalPages);

  // Info tampilan: "Menampilkan X–Y dari Z"
  const showingFrom = total === 0 ? 0 : (page - 1) * limit + 1;
  const showingTo = Math.min(page * limit, total);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Open create modal
  const openCreateModal = () => {
    setEditMode(false);
    setFormId("");
    setFormTitle("");
    setFormImage("");
    setFormCategoryId(categories.length > 0 ? categories[0].id : "");
    setFormArtistId("");
    setFormError("");
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (item: PortfolioItem) => {
    setEditMode(true);
    setFormId(item.id);
    setFormTitle(item.title);
    setFormImage(item.imageUrl);
    setFormCategoryId(item.categoryId ?? "");
    setFormArtistId(item.artistId ?? "");
    setFormError("");
    setShowModal(true);
  };

  // Delete confirmation
  const openDeleteConfirm = (item: PortfolioItem) => {
    setDeleteTarget(item);
    setDeleteConfirmOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeletingId(deleteTarget.id);
    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setDeleteConfirmOpen(false);
      setDeleteTarget(null);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : "Failed to delete the portfolio item"
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Save (create / update)
  const handleSave = async () => {
    setFormError("");
    if (!formTitle.trim() || !formImage.trim()) {
      setFormError("Title and image are required");
      return;
    }

    const payload: Partial<PortfolioItem> = {
      title: formTitle.trim(),
      imageUrl: formImage.trim(),
      artistId: formArtistId || undefined,
      categoryId: formCategoryId || undefined,
    };

    try {
      if (editMode) {
        await updateMutation.mutateAsync({ id: formId, data: payload });
      } else {
        await createMutation.mutateAsync(payload);
      }
      setShowModal(false);
    } catch (err: unknown) {
      setFormError(
        err instanceof Error ? err.message : "An error occurred"
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
            Portfolio
          </h1>
          <p className="text-[11px] text-[#1A1A1A]/40 mt-1 tracking-[0.05em]">
            {total} portfolio items found
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-black text-[11px] font-extrabold tracking-[0.1em] uppercase hover:bg-[#c4a22e] transition-colors"
        >
          <Plus size={16} />
          Add Portfolio Item
        </button>
      </div>

      {/* Search & Filter — Baris atas */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#1A1A1A]/30"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by portfolio title or category name..."
            className="w-full pl-9 pr-4 py-2.5 text-[11px] bg-white border border-[#C4BCB3]/40 rounded-lg focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-all text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
          />
        </div>
        <select
          value={categorySlug}
          onChange={(e) => {
            setCategorySlug(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2.5 text-[11px] bg-white border border-[#C4BCB3]/40 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-all text-[#1A1A1A] min-w-[160px]"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>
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
                  Image
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Title
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Category
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Artist
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40">
                  Date
                </th>
                <th className="px-4 py-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/40 w-24">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Loader2
                      size={20}
                      className="animate-spin mx-auto text-[#D4AF37]"
                    />
                    <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                      Loading data...
                    </p>
                  </td>
                </tr>
              ) : portfolios.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <ImageIcon
                      size={32}
                      className="mx-auto text-[#1A1A1A]/15"
                    />
                    <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                      No portfolio items yet
                    </p>
                    <button
                      onClick={openCreateModal}
                      className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#D4AF37] hover:text-[#c4a22e] transition-all"
                    >
                      + Add Portfolio Item
                    </button>
                  </td>
                </tr>
              ) : (
                portfolios.map((item: PortfolioItem, idx: number) => (
                  <tr
                    key={item.id}
                    className="border-b border-[#C4BCB3]/10 hover:bg-[#f5f3f0]/30 transition-colors"
                  >
                    <td className="px-4 py-3 text-[11px] text-[#1A1A1A]/40">
                      {(page - 1) * limit + idx + 1}
                    </td>
                     <td className="px-4 py-3">
                       <div className="w-14 h-14 rounded-lg border border-[#C4BCB3]/20 overflow-hidden bg-[#f5f3f0]/50 relative shrink-0">
                         {(() => {
                           const proxyUrl = toProxyUrl(item.imageUrl);
                           return proxyUrl ? (
                             <Image
                               src={proxyUrl}
                               alt={item.title}
                               fill
                               sizes="56px"
                               className="object-cover"
                               unoptimized
                               onError={(e) => {
                                 (e.target as HTMLImageElement).style.display =
                                   "none";
                               }}
                             />
                           ) : (
                             <div className="w-full h-full flex items-center justify-center">
                               <ImageIcon
                                 size={18}
                                 className="text-[#1A1A1A]/25"
                               />
                             </div>
                           );
                         })()}
                       </div>
                     </td>
                    <td className="px-4 py-3 text-[12px] font-semibold text-[#1A1A1A] max-w-[200px] truncate">
                      {item.title}
                    </td>
                     <td className="px-4 py-3">
                       <span className="inline-block px-2.5 py-1 text-[10px] font-extrabold rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                         {item.portfolioCategory?.name || "—"}
                       </span>
                     </td>
                    <td className="px-4 py-3 text-[11px] text-[#1A1A1A]/60">
                      {item.artist?.name || "—"}
                    </td>
                    <td className="px-4 py-3 text-[10px] text-[#1A1A1A]/40">
                      {formatDate(item.updatedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(item)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => openDeleteConfirm(item)}
                          disabled={deletingId === item.id}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
                          title="Delete"
                        >
                          {deletingId === item.id ? (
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
          ) : portfolios.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <ImageIcon size={32} className="mx-auto text-[#1A1A1A]/15" />
              <p className="text-[11px] text-[#1A1A1A]/40 mt-2">
                No portfolio items yet
              </p>
              <button
                onClick={openCreateModal}
                className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#D4AF37] hover:text-[#c4a22e] transition-all"
              >
                + Add Portfolio Item
              </button>
            </div>
          ) : (
            portfolios.map((item: PortfolioItem) => (
              <div
                key={item.id}
                className="p-3 sm:p-4 hover:bg-[#f5f3f0]/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                   <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg border border-[#C4BCB3]/20 overflow-hidden bg-[#f5f3f0]/50 relative shrink-0">
                     {(() => {
                       const proxyUrl = toProxyUrl(item.imageUrl);
                       return proxyUrl ? (
                         <Image
                           src={proxyUrl}
                           alt={item.title}
                           fill
                           sizes="64px"
                           className="object-cover"
                           unoptimized
                           onError={(e) => {
                             (e.target as HTMLImageElement).style.display =
                               "none";
                           }}
                         />
                       ) : (
                         <div className="w-full h-full flex items-center justify-center">
                           <ImageIcon size={18} className="text-[#1A1A1A]/25" />
                         </div>
                       );
                     })()}
                   </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-extrabold text-[#1A1A1A] text-sm truncate">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => openEditModal(item)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => openDeleteConfirm(item)}
                          disabled={deletingId === item.id}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
                        >
                          {deletingId === item.id ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Trash2 size={13} />
                          )}
                        </button>
                      </div>
                    </div>
                     <div className="flex flex-wrap items-center gap-2 mt-1.5">
                       <span className="inline-block px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-[#D4AF37]/10 text-[#D4AF37]">
                         {item.portfolioCategory?.name || "—"}
                       </span>
                      {item.artist?.name && (
                        <span className="text-[10px] text-[#1A1A1A]/50">
                          {item.artist.name}
                        </span>
                      )}
                    </div>
                    <p className="text-[9px] text-[#1A1A1A]/30 mt-1">
                      {formatDate(item.updatedAt)}
                    </p>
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
                : `Showing ${showingFrom}–${showingTo} of ${total} items`}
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

      {/* Modal Create/Edit */}
      {showModal && (
        <AdminPortal>
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 backdrop-blur-sm p-3 sm:p-4"
            onClick={() => setShowModal(false)}
          >
            <div
              className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-md max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-[#C4BCB3]/10">
                <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
                  {editMode ? "Edit Portfolio Item Item" : "Add Portfolio Item"}
                </h3>
                <button
                  onClick={() => setShowModal(false)}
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
                    Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSave();
                      }
                    }}
                    autoFocus
                    placeholder="Enter a portfolio title"
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A] placeholder:text-[#1A1A1A]/30"
                  />
                </div>

                {/* Image */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Image <span className="text-red-400">*</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formImage}
                      onChange={(e) => setFormImage(e.target.value)}
                      placeholder="https://..."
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
                     const proxyUrl = toProxyUrl(formImage);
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

                {/* Category */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Category
                  </label>
                  <select
                    value={formCategoryId}
                    onChange={(e) => setFormCategoryId(e.target.value)}
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A]"
                  >
                    <option value="">Uncategorized</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Artist */}
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 mb-1.5">
                    Artist
                  </label>
                  <select
                    value={formArtistId}
                    onChange={(e) => setFormArtistId(e.target.value)}
                    className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#C4BCB3]/60 rounded-none focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors text-[#1A1A1A]"
                  >
                    <option value="">Automatic (first artist)</option>
                    {artists.map((artist: Artist) => (
                      <option key={artist.id} value={artist.id}>
                        {artist.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-2 px-4 sm:px-5 py-3 sm:py-4 border-t border-[#C4BCB3]/10">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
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

      {/* Delete Confirmation Modal */}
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
                  Delete Portfolio Item
                </h3>
                <p className="text-[11px] text-[#1A1A1A]/50 mt-0.5">
                  This action cannot be undone.
                </p>
              </div>
            </div>

            <p className="text-sm text-[#1A1A1A] mb-4">
              Are you sure you want to delete{" "}
              <strong className="text-[#D4AF37]">
                {deleteTarget.title}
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

      {/* Media Library — dibungkus AdminPortal agar tampil di atas modal Add Portfolio Item */}
      {showMediaLibrary && (
        <AdminPortal>
          <MediaLibrary
            open={showMediaLibrary}
            onClose={() => setShowMediaLibrary(false)}
            onSelect={(url: string) => {
              setFormImage(url);
              setShowMediaLibrary(false);
            }}
            title="Choose Portfolio Image"
            defaultPrefix="portfolio/"
          />
        </AdminPortal>
      )}
    </div>
  );
}
