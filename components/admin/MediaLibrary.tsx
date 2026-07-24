"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  X,
  Search,
  Trash2,
  Upload,
  Copy,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Images,
} from "lucide-react";
import { useMedia, useDeleteMedia, useUploadMedia } from "@/hooks/useAdminQueries";
import type { MediaItem } from "@/lib/api-client";

interface MediaLibraryProps {
  open: boolean;
  onClose: () => void;
  onSelect?: (url: string) => void;
  accept?: string;
  defaultPrefix?: string;
  /** @deprecated Gunakan defaultPrefix */
  prefix?: string;
  /** Judul opsional untuk header */
  title?: string;
  /** Jika true, memungkinkan multi-select */
  multiSelect?: boolean;
  onMultiSelect?: (items: MediaItem[]) => void;
}

const PREFIXES = ["blog/", "gallery/", "hero/", "uploads/", ""];
const PAGE_SIZE = 20;

export default function MediaLibrary({
  open,
  onClose,
  onSelect,
  multiSelect = false,
  onMultiSelect,
  defaultPrefix = "blog/",
  prefix,
  title,
}: MediaLibraryProps) {
  const effectivePrefix = prefix ?? defaultPrefix;
  const [activePrefix, setActivePrefix] = useState(effectivePrefix);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [notification, setNotification] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isFetching, isError, refetch } = useMedia(activePrefix, page, PAGE_SIZE);
  const deleteMedia = useDeleteMedia();
  const uploadMedia = useUploadMedia();

  const items = data?.items ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  // Reset page saat prefix berubah
  useEffect(() => {
    setPage(1);
  }, [activePrefix]);

  // Reset selected saat prefix berubah
  useEffect(() => {
    setSelected(new Set());
  }, [activePrefix]);

  const showNotification = useCallback((message: string, type: "success" | "error") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const handleDelete = useCallback(
    async (objectName: string) => {
      if (!confirm("Yakin ingin menghapus file ini?")) return;
      try {
        await deleteMedia.mutateAsync(objectName);
        showNotification("File berhasil dihapus", "success");
        // Jika halaman kosong setelah delete, mundur satu halaman (kecuali halaman 1)
        if (items.length === 1 && page > 1) {
          setPage(page - 1);
        }
      } catch {
        showNotification("Gagal menghapus file", "error");
      }
    },
    [deleteMedia, showNotification, items.length, page]
  );

  const handleDeleteSelected = useCallback(async () => {
    if (selected.size === 0) return;
    if (!confirm(`Yakin ingin menghapus ${selected.size} file?`)) return;
    try {
      for (const objectName of selected) {
        await deleteMedia.mutateAsync(objectName);
      }
      setSelected(new Set());
      showNotification(`${selected.size} file berhasil dihapus`, "success");
      refetch();
    } catch {
      showNotification("Gagal menghapus beberapa file", "error");
    }
  }, [selected, deleteMedia, showNotification, refetch]);

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      let successCount = 0;
      let failCount = 0;

      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("prefix", activePrefix);

        try {
          await uploadMedia.mutateAsync(formData);
          successCount++;
        } catch {
          failCount++;
        }
      }

      if (successCount > 0) {
        showNotification(`${successCount} file berhasil diupload`, "success");
        refetch();
      }
      if (failCount > 0) {
        showNotification(`${failCount} file gagal diupload`, "error");
      }

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [uploadMedia, activePrefix, showNotification, refetch]
  );

  const handleCopyUrl = useCallback(
    async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
        showNotification("URL berhasil disalin", "success");
      } catch {
        showNotification("Gagal menyalin URL", "error");
      }
    },
    [showNotification]
  );

  const handleSelectItem = useCallback(
    (item: MediaItem) => {
      if (multiSelect) {
        setSelected((prev) => {
          const next = new Set(prev);
          if (next.has(item.objectName)) {
            next.delete(item.objectName);
          } else {
            next.add(item.objectName);
          }
          return next;
        });
      } else if (onSelect) {
        onSelect(item.url);
        onClose();
      }
    },
    [multiSelect, onSelect, onClose]
  );

  const handleConfirmMultiSelect = useCallback(() => {
    if (onMultiSelect) {
      const selectedItems = items.filter((item) => selected.has(item.objectName));
      onMultiSelect(selectedItems);
    }
    onClose();
  }, [onMultiSelect, items, selected, onClose]);

  const toggleSelectAll = useCallback(() => {
    if (selected.size === items.length) {
      setSelected(new Set());
    } else {
      setSelected(new Set(items.map((item) => item.objectName)));
    }
  }, [selected.size, items]);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const filteredItems = search
    ? items.filter((item) =>
        item.objectName.toLowerCase().includes(search.toLowerCase())
      )
    : items;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-5xl max-h-[90vh] bg-[#1a1614] border border-[#3a3029] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#3a3029] shrink-0">
          <div className="flex items-center gap-3">
            <Images className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-[#e8ddd4]">
              {title ?? "Media Library"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#2a2522] text-[#b0a69b] hover:text-[#e8ddd4] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-[#3a3029] shrink-0">
          {/* Prefix Selector */}
          <select
            value={activePrefix}
            onChange={(e) => setActivePrefix(e.target.value)}
            className="bg-[#25201c] text-[#e8ddd4] px-3 py-2 rounded-lg border border-[#3a3029] text-sm focus:outline-none focus:border-amber-600"
          >
            {PREFIXES.map((p) => (
              <option key={p} value={p}>
                {p || "(root)"}
              </option>
            ))}
          </select>

          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8a7e74]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari file..."
              className="w-full bg-[#25201c] text-[#e8ddd4] pl-10 pr-4 py-2 rounded-lg border border-[#3a3029] text-sm focus:outline-none focus:border-amber-600"
            />
          </div>

          {/* Upload Button */}
          <label className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg cursor-pointer transition-colors text-sm font-medium shrink-0">
            <Upload className="w-4 h-4" />
            Upload
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Multi-select actions */}
        {multiSelect && selected.size > 0 && (
          <div className="flex items-center justify-between px-4 py-2 bg-amber-600/10 border-b border-amber-600/30 shrink-0">
            <span className="text-sm text-amber-400">
              {selected.size} file dipilih
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleConfirmMultiSelect}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white text-sm rounded-lg transition-colors"
              >
                Pilih
              </button>
              <button
                onClick={handleDeleteSelected}
                disabled={deleteMedia.isPending}
                className="px-3 py-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 text-sm rounded-lg transition-colors"
              >
                Hapus
              </button>
            </div>
          </div>
        )}

        {/* Notification */}
        {notification && (
          <div
            className={`mx-4 mt-3 px-4 py-2 rounded-lg text-sm font-medium shrink-0 ${
              notification.type === "success"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                : "bg-red-500/10 text-red-400 border border-red-500/30"
            }`}
          >
            {notification.message}
          </div>
        )}

        {/* Grid / Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading || (isFetching && !data) ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#8a7e74] gap-3">
              <p>Gagal memuat media</p>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-sm transition-colors"
              >
                Coba Lagi
              </button>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#8a7e74] gap-2">
              <Images className="w-12 h-12 opacity-30" />
              <p>{search ? "Tidak ada file yang cocok" : "Belum ada file di folder ini"}</p>
            </div>
          ) : (
            <>
              {/* Select All Toggle */}
              {multiSelect && (
                <div className="mb-3">
                  <button
                    onClick={toggleSelectAll}
                    className="text-xs text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    {selected.size === filteredItems.length
                      ? "Batalkan pilih semua"
                      : "Pilih semua"}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredItems.map((item) => (
                  <div
                    key={item.objectName}
                    onClick={() => handleSelectItem(item)}
                    className={`group relative aspect-square rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                      selected.has(item.objectName)
                        ? "border-amber-500 ring-2 ring-amber-500/50"
                        : "border-transparent hover:border-[#4a4039]"
                    } ${isFetching ? "opacity-50" : ""}`}
                  >
                    <img
                      src={item.url}
                      alt={item.objectName}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />

                    {/* Overlay Hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end justify-between p-2 opacity-0 group-hover:opacity-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyUrl(item.url);
                        }}
                        className="p-1.5 bg-[#1a1614]/80 rounded-lg text-[#e8ddd4] hover:bg-[#1a1614] transition-colors"
                        title="Salin URL"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.objectName);
                        }}
                        disabled={deleteMedia.isPending}
                        className="p-1.5 bg-red-600/80 rounded-lg text-white hover:bg-red-600 transition-colors"
                        title="Hapus"
                      >
                        {deleteMedia.isPending ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* File Size Badge */}
                    <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-[#b0a69b]">
                      {formatFileSize(item.size)}
                    </div>

                    {/* Selected Checkmark */}
                    {selected.has(item.objectName) && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-[#3a3029] shrink-0 bg-[#1e1a17]">
            <span className="text-sm text-[#8a7e74]">
              {total > 0
                ? `Menampilkan ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} dari ${total}`
                : "Tidak ada data"}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1 || isFetching}
                className="p-2 rounded-lg text-[#b0a69b] hover:text-[#e8ddd4] hover:bg-[#2a2522] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Halaman Pertama */}
              {page > 3 && (
                <>
                  <button
                    onClick={() => setPage(1)}
                    className="w-8 h-8 rounded-lg text-sm text-[#b0a69b] hover:text-[#e8ddd4] hover:bg-[#2a2522] transition-colors"
                  >
                    1
                  </button>
                  {page > 4 && (
                    <span className="px-1 text-[#6a6059]">...</span>
                  )}
                </>
              )}

              {/* Halaman Sekitar */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => Math.abs(p - page) <= 2)
                .map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    disabled={isFetching}
                    className={`w-8 h-8 rounded-lg text-sm transition-colors ${
                      p === page
                        ? "bg-amber-600 text-white font-medium"
                        : "text-[#b0a69b] hover:text-[#e8ddd4] hover:bg-[#2a2522]"
                    }`}
                  >
                    {p}
                  </button>
                ))}

              {/* Halaman Terakhir */}
              {page < totalPages - 2 && (
                <>
                  {page < totalPages - 3 && (
                    <span className="px-1 text-[#6a6059]">...</span>
                  )}
                  <button
                    onClick={() => setPage(totalPages)}
                    className="w-8 h-8 rounded-lg text-sm text-[#b0a69b] hover:text-[#e8ddd4] hover:bg-[#2a2522] transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages || isFetching}
                className="p-2 rounded-lg text-[#b0a69b] hover:text-[#e8ddd4] hover:bg-[#2a2522] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}