"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
  Image as ImageIcon,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  FolderOpen,
} from "lucide-react";
import Image from "next/image";
import MediaLibrary from "@/components/admin/MediaLibrary";

interface Artist {
  id: string;
  name: string;
}

interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
}

interface Portfolio {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
  categoryId: string | null;
  portfolioCategory: PortfolioCategory | null;
  artistId: string;
  artist: { id: string; name: string };
  createdAt: string;
  updatedAt: string;
}

export default function PortfoliosPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formImageUrl, setFormImageUrl] = useState("");
  const [formCategory, setFormCategory] = useState("Traditional");
  const [formArtistId, setFormArtistId] = useState("");
  const [formId, setFormId] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [showMediaLibrary, setShowMediaLibrary] = useState(false);

  const [categories, setCategories] = useState<PortfolioCategory[]>([]);

  const limit = 20;

  // Fetch data
  const fetchPortfolios = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", String(page));
      params.set("limit", String(limit));
      if (search) params.set("search", search);
      if (categoryFilter) params.set("category", categoryFilter);

      const res = await fetch(`/api/admin/portfolios?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPortfolios(data.portfolios || []);
        setTotal(data.total || 0);
        setTotalPages(data.totalPages || 1);
      }
    } catch (err) {
      console.error("Fetch portfolios error:", err);
    } finally {
      setLoading(false);
    }
  }, [page, search, categoryFilter]);

  const fetchArtists = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/artists");
      if (res.ok) {
        const data = await res.json();
        setArtists(data.artists || []);
      }
    } catch (err) {
      console.error("Fetch artists error:", err);
    }
  }, []);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/portfolio-categories");
      if (res.ok) {
        const data = await res.json();
        const cats: PortfolioCategory[] = data.categories || [];
        setCategories(cats);
        if (cats.length > 0) {
          setFormCategory(cats[0].name);
          setCategoryFilter("");
        }
      }
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    fetchPortfolios();
  }, [fetchPortfolios]);

  useEffect(() => {
    fetchArtists();
  }, [fetchArtists]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  // Reset page when search/filter changes
  useEffect(() => {
    setPage(1);
  }, [search, categoryFilter]);

  // Open create modal
  const openCreateModal = () => {
    setEditMode(false);
    setFormId("");
    setFormTitle("");
    setFormImageUrl("");
    setFormCategory(categories.length > 0 ? categories[0].name : "");
    setFormArtistId("");
    setFormError("");
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (item: Portfolio) => {
    setEditMode(true);
    setFormId(item.id);
    setFormTitle(item.title);
    setFormImageUrl(item.imageUrl);
    setFormCategory(item.category);
    setFormArtistId(item.artistId);
    setFormError("");
    setShowModal(true);
  };

  // Save (create / update)
  const handleSave = async () => {
    setFormError("");
    if (!formTitle.trim() || !formImageUrl.trim() || !formCategory) {
      setFormError("All fields are required");
      return;
    }

    setSaving(true);
    try {
      if (editMode) {
        // Update
        const res = await fetch("/api/admin/portfolios", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: formId,
            title: formTitle.trim(),
            imageUrl: formImageUrl.trim(),
            category: formCategory,
            artistId: formArtistId || undefined,
          }),
        });
        if (!res.ok) {
          const err = await res.json();
          setFormError(err.error || "Failed to update portfolio");
          return;
        }
      } else {
        // Create
        const res = await fetch("/api/admin/portfolios", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: formTitle.trim(),
            imageUrl: formImageUrl.trim(),
            category: formCategory,
            artistId: formArtistId || undefined,
          }),
        });
        if (!res.ok) {
          const err = await res.json();
          setFormError(err.error || "Failed to create portfolio");
          return;
        }
      }
      setShowModal(false);
      fetchPortfolios();
    } catch (err) {
      console.error("Save portfolio error:", err);
      setFormError("Network error occurred");
    } finally {
      setSaving(false);
    }
  };

  // Delete
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio?")) return;

    setDeletingId(id);
    try {
      const res = await fetch("/api/admin/portfolios", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        fetchPortfolios();
      } else {
        alert("Failed to delete portfolio");
      }
    } catch (err) {
      console.error("Delete portfolio error:", err);
      alert("Failed to delete portfolio");
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#0f0b0a] tracking-[0.05em]">
            Portfolio
          </h1>
          <p className="text-[11px] text-[#0f0b0a]/50 mt-1">
            {total} portfolio items found
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#ba8426] text-white text-[11px] font-bold uppercase tracking-[0.1em] rounded-lg hover:bg-[#c9952f] transition-all shadow-sm"
        >
          <Plus size={16} />
          Add Portfolio
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0f0b0a]/30"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or category..."
            className="w-full pl-9 pr-4 py-2.5 text-[11px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 focus:ring-1 focus:ring-[#ba8426]/30 transition-all text-[#0f0b0a] placeholder:text-[#0f0b0a]/30"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2.5 text-[11px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 transition-all text-[#0f0b0a] min-w-[160px]"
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
      <div className="bg-white rounded-xl border border-[#ba8426]/20 shadow-sm overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[#ba8426]/10 bg-[#ba8426]/5">
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 w-12">
                  #
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50">
                  Image
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50">
                  Title
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50">
                  Category
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50">
                  Artist
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50">
                  Date
                </th>
                <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 w-24">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Loader2
                      size={20}
                      className="animate-spin mx-auto text-[#ba8426]"
                    />
                    <p className="text-[11px] text-[#0f0b0a]/40 mt-2">
                      Loading data...
                    </p>
                  </td>
                </tr>
              ) : portfolios.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <ImageIcon
                      size={32}
                      className="mx-auto text-[#0f0b0a]/15"
                    />
                    <p className="text-[11px] text-[#0f0b0a]/40 mt-2">
                      No portfolio data yet
                    </p>
                    <button
                      onClick={openCreateModal}
                      className="mt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#ba8426] hover:text-[#c9952f] transition-all"
                    >
                      + Add Portfolio
                    </button>
                  </td>
                </tr>
              ) : (
                portfolios.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="border-b border-[#ba8426]/5 hover:bg-[#ba8426]/[0.02] transition-colors"
                  >
                    <td className="px-4 py-3 text-[11px] text-[#0f0b0a]/40">
                      {(page - 1) * limit + idx + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-14 h-14 rounded-lg border border-[#ba8426]/15 overflow-hidden bg-[#ba8426]/5 relative shrink-0">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                            unoptimized
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = "none";
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon size={18} className="text-[#0f0b0a]/25" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12px] font-medium text-[#0f0b0a] max-w-[200px] truncate">
                      {item.title}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2.5 py-1 text-[10px] font-semibold rounded-full bg-[#ba8426]/10 text-[#ba8426]">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[11px] text-[#0f0b0a]/60">
                      {item.artist?.name || "-"}
                    </td>
                    <td className="px-4 py-3 text-[10px] text-[#0f0b0a]/40">
                      {formatDate(item.updatedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(item)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#ba8426] hover:bg-[#ba8426]/10 transition-all"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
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
        <div className="lg:hidden divide-y divide-[#ba8426]/10">
          {loading ? (
            <div className="px-4 py-12 text-center">
              <Loader2 size={20} className="animate-spin mx-auto text-[#ba8426]" />
              <p className="text-[11px] text-[#0f0b0a]/40 mt-2">Loading data...</p>
            </div>
          ) : portfolios.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <ImageIcon size={32} className="mx-auto text-[#0f0b0a]/15" />
              <p className="text-[11px] text-[#0f0b0a]/40 mt-2">No portfolio data yet</p>
              <button
                onClick={openCreateModal}
                className="mt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#ba8426] hover:text-[#c9952f] transition-all"
              >
                + Add Portfolio
              </button>
            </div>
          ) : (
            portfolios.map((item, idx) => (
              <div key={item.id} className="p-3 sm:p-4 hover:bg-[#ba8426]/[0.02] transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg border border-[#ba8426]/15 overflow-hidden bg-[#ba8426]/5 relative shrink-0">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="64px"
                        className="object-cover"
                        unoptimized
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon size={18} className="text-[#0f0b0a]/25" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-[#0f0b0a] text-sm truncate">{item.title}</p>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => openEditModal(item)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#ba8426] hover:bg-[#ba8426]/10 transition-all"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          disabled={deletingId === item.id}
                          className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-red-500 hover:bg-red-50 transition-all disabled:opacity-50"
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
                      <span className="inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full bg-[#ba8426]/10 text-[#ba8426]">
                        {item.category}
                      </span>
                      {item.artist?.name && (
                        <span className="text-[10px] text-[#0f0b0a]/50">{item.artist.name}</span>
                      )}
                    </div>
                    <p className="text-[9px] text-[#0f0b0a]/30 mt-1">{formatDate(item.updatedAt)}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-[#ba8426]/10 bg-[#ba8426]/[0.02]">
            <p className="text-[10px] text-[#0f0b0a]/40">
              Page {page} of {totalPages} ({total} items)
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-[10px] font-bold transition-all ${
                    p === page
                      ? "bg-[#ba8426] text-white"
                      : "text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10"
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Create/Edit */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white rounded-lg sm:rounded-xl border border-[#ba8426]/20 shadow-2xl w-full max-w-xs sm:max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-4 border-b border-[#ba8426]/10">
              <h3 className="text-xs sm:text-sm font-bold text-[#0f0b0a] tracking-[0.05em]">
                {editMode ? "Edit Portfolio" : "Add Portfolio"}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="w-7 h-7 flex items-center justify-center rounded-lg text-[#0f0b0a]/40 hover:text-[#0f0b0a] hover:bg-[#ba8426]/10 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-4 sm:px-5 py-3 sm:py-4 space-y-3 sm:space-y-4">
              {formError && (
                <div className="px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-[11px] text-red-600">
                  {formError}
                </div>
              )}

              {/* Title */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 mb-1.5">
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Enter portfolio title"
                  className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 focus:ring-1 focus:ring-[#ba8426]/30 transition-all text-[#0f0b0a] placeholder:text-[#0f0b0a]/30"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 mb-1.5">
                  Image URL <span className="text-red-400">*</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3 py-2.5 text-[12px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 focus:ring-1 focus:ring-[#ba8426]/30 transition-all text-[#0f0b0a] placeholder:text-[#0f0b0a]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowMediaLibrary(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 bg-[#ba8426]/10 text-[#ba8426] text-[11px] font-bold uppercase tracking-[0.05em] rounded-lg hover:bg-[#ba8426]/20 transition-all border border-[#ba8426]/30 shrink-0"
                  >
                    <FolderOpen size={14} />
                    Library
                  </button>
                </div>
                {/* Preview */}
                {formImageUrl && (
                  <div className="mt-2 w-full h-32 rounded-lg border border-[#ba8426]/15 overflow-hidden bg-[#ba8426]/5 relative">
                    <Image
                      src={formImageUrl}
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
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 mb-1.5">
                  Category <span className="text-red-400">*</span>
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 focus:ring-1 focus:ring-[#ba8426]/30 transition-all text-[#0f0b0a]"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Artist */}
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 mb-1.5">
                  Artist
                </label>
                <select
                  value={formArtistId}
                  onChange={(e) => setFormArtistId(e.target.value)}
                  className="w-full px-3 py-2.5 text-[12px] bg-white border border-[#ba8426]/20 rounded-lg focus:outline-none focus:border-[#ba8426]/60 focus:ring-1 focus:ring-[#ba8426]/30 transition-all text-[#0f0b0a]"
                >
                  <option value="">Auto (first artist)</option>
                  {artists.map((artist) => (
                    <option key={artist.id} value={artist.id}>
                      {artist.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 px-4 sm:px-5 py-3 sm:py-4 border-t border-[#ba8426]/10">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-[#0f0b0a]/50 hover:text-[#0f0b0a] hover:bg-[#ba8426]/5 rounded-lg transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#ba8426] text-white text-[10px] font-bold uppercase tracking-[0.1em] rounded-lg hover:bg-[#c9952f] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : null}
                {editMode ? "Save" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Media Library */}
      <MediaLibrary
        open={showMediaLibrary}
        onClose={() => setShowMediaLibrary(false)}
        onSelect={(url) => {
          setFormImageUrl(url);
          setShowMediaLibrary(false);
        }}
        title="Select Portfolio Image"
        prefix="portfolio/"
      />
    </div>
  );
}
