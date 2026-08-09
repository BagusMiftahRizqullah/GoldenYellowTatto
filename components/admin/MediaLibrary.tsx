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
  /** Title opsional untuk header */
  title?: string;
  /** Jika true, memungkinkan multi-select */
  multiSelect?: boolean;
  onMultiSelect?: (items: MediaItem[]) => void;
}

const PREFIXES = ["blog/", "portfolio/", "gallery/", "hero/", "uploads/", ""];
const PAGE_SIZE = 20;

export default function MediaLibrary({
  open,
  onClose,
  onSelect,
  multiSelect = false,
  onMultiSelect,
  accept = "image/*",
  defaultPrefix = "",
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
  const [uploadProgress, setUploadProgress] = useState<{
    current: number;
    total: number;
    percent: number;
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
      if (!confirm("Are you sure you want to delete this file?")) return;
      try {
        await deleteMedia.mutateAsync(objectName);
        showNotification("File deleted successfully", "success");
        // Jika page kosong setelah delete, mundur satu page (kecuali page 1)
        if (items.length === 1 && page > 1) {
          setPage(page - 1);
        }
      } catch {
        showNotification("Failed to delete the file", "error");
      }
    },
    [deleteMedia, showNotification, items.length, page]
  );

  const handleDeleteSelected = useCallback(async () => {
    if (selected.size === 0) return;
    if (!confirm(`Are you sure you want to delete ${selected.size} files?`)) return;
    try {
      for (const objectName of selected) {
        await deleteMedia.mutateAsync(objectName);
      }
      setSelected(new Set());
      showNotification(`${selected.size} files deleted successfully`, "success");
      refetch();
    } catch {
      showNotification("Failed to delete some files", "error");
    }
  }, [selected, deleteMedia, showNotification, refetch]);

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      const totalFiles = files.length;
      let successCount = 0;
      let failCount = 0;
      const failureMessages: string[] = [];

      for (let i = 0; i < totalFiles; i++) {
        const file = files[i];

        // Set progress awal untuk file ini
        setUploadProgress({
          current: i + 1,
          total: totalFiles,
          percent: 0,
        });

        const formData = new FormData();
        formData.append("file", file);
        formData.append("prefix", activePrefix);

        try {
          await uploadMedia.mutateAsync({
            formData,
            onProgress: (percent: number) => {
              setUploadProgress({
                current: i + 1,
                total: totalFiles,
                percent,
              });
            },
          });
          successCount++;
        } catch (error) {
          failCount++;
          failureMessages.push(
            error instanceof Error ? error.message : `Failed to upload ${file.name}`
          );
        }
      }

      // Delete progress bar
      setUploadProgress(null);

      if (successCount > 0) {
        showNotification(`${successCount} files uploaded successfully`, "success");
        refetch();
      }
      if (failCount > 0) {
        showNotification(
          failureMessages[0] || `${failCount} files failed to upload`,
          "error"
        );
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
        showNotification("URL copied successfully", "success");
      } catch {
        showNotification("Failed to copy the URL", "error");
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

  const acceptsImages = accept.includes("image") || accept === "*/*";
  const acceptsVideos = accept.includes("video") || accept === "*/*";
  const isVideoItem = (objectName: string) =>
    /\.(mp4|webm|ogg|ogv|m4v)$/i.test(objectName);

  const acceptedItems = items.filter((item) =>
    isVideoItem(item.objectName) ? acceptsVideos : acceptsImages
  );

  const filteredItems = search
    ? acceptedItems.filter((item) =>
        item.objectName.toLowerCase().includes(search.toLowerCase())
      )
    : acceptedItems;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="w-full max-w-5xl max-h-[90vh] bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#C4BCB3]/10 shrink-0">
          <div className="flex items-center gap-3">
            <Images className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
              {title ?? "Media Library"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#f5f3f0] text-[#1A1A1A]/40 hover:text-[#D4AF37] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 p-4 border-b border-[#C4BCB3]/10 shrink-0">
          {/* Prefix Selector */}
          <select
            value={activePrefix}
            onChange={(e) => setActivePrefix(e.target.value)}
            className="bg-white text-[#1A1A1A] px-3 py-2 rounded-lg border border-[#C4BCB3]/60 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30"
          >
            {PREFIXES.map((p) => (
              <option key={p} value={p}>
                {p || "(root)"}
              </option>
            ))}
          </select>

          {/* Search */}
          <div className="relative flex-1 min-w-[180px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1A1A1A]/30" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search file..."
              className="w-full bg-white text-[#1A1A1A] pl-10 pr-4 py-2 rounded-lg border border-[#C4BCB3]/60 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#1A1A1A]/30"
            />
          </div>

          {/* Upload Button */}
          <label className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] hover:bg-[#c4a22e] text-black rounded-lg cursor-pointer transition-colors text-sm font-extrabold uppercase tracking-[0.05em] shrink-0">
            <Upload className="w-4 h-4" />
            Upload
            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* Upload Progress Bar */}
        {uploadProgress && (
          <div className="px-4 py-3 border-b border-[#C4BCB3]/10 bg-[#f5f3f0]/50 shrink-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-semibold text-[#1A1A1A]">
                Uploading file {uploadProgress.current} of {uploadProgress.total}
              </span>
              <span className="text-sm font-bold text-[#D4AF37]">
                {uploadProgress.percent > 0
                  ? `${uploadProgress.percent}%`
                  : "Memulai..."}
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#C4BCB3]/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D4AF37] rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${uploadProgress.percent > 0 ? uploadProgress.percent : 5}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Multi-select actions */}
        {multiSelect && selected.size > 0 && (
          <div className="flex items-center justify-between px-4 py-2 bg-[#D4AF37]/10 border-b border-[#D4AF37]/20 shrink-0">
            <span className="text-sm text-[#D4AF37] font-extrabold">
              {selected.size} files selected
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleConfirmMultiSelect}
                className="px-3 py-1 bg-[#D4AF37] hover:bg-[#c4a22e] text-black text-sm font-extrabold rounded-lg transition-colors"
              >
                Choose
              </button>
              <button
                onClick={handleDeleteSelected}
                disabled={deleteMedia.isPending}
                className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-extrabold rounded-lg transition-colors border border-red-200"
              >
                Delete
              </button>
            </div>
          </div>
        )}

        {/* Notification */}
        {notification && (
          <div
            className={`mx-4 mt-3 px-4 py-2 rounded-lg text-sm font-medium shrink-0 ${
              notification.type === "success"
                ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                : "bg-red-50 text-red-500 border border-red-200"
            }`}
          >
            {notification.message}
          </div>
        )}

        {/* Grid / Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading || (isFetching && !data) ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#1A1A1A]/40 gap-3">
              <p>Failed to load media</p>
              <button
                onClick={() => refetch()}
                className="px-4 py-2 bg-[#D4AF37] hover:bg-[#c4a22e] text-black rounded-lg text-sm font-extrabold transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#1A1A1A]/30 gap-2">
              <Images className="w-12 h-12 opacity-30" />
              <p>{search ? "No matching files" : "There are no files in this folder yet"}</p>
            </div>
          ) : (
            <>
              {/* Select All Toggle */}
              {multiSelect && (
                <div className="mb-3">
                  <button
                    onClick={toggleSelectAll}
                    className="text-xs text-[#D4AF37] hover:text-[#c4a22e] font-extrabold transition-colors"
                  >
                    {selected.size === filteredItems.length
                      ? "Deselect all"
                      : "Select all"}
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
                        ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/50"
                        : "border-[#C4BCB3]/20 hover:border-[#D4AF37]/50"
                    } ${isFetching ? "opacity-50" : ""}`}
                  >
                    {isVideoItem(item.objectName) ? (
                      <>
                        <video
                          src={item.url}
                          aria-label={item.objectName}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover bg-black"
                        />
                        <div className="absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          Video
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.objectName}
                        width={320}
                        height={320}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    )}

                    {/* Overlay Hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end justify-between p-2 opacity-0 group-hover:opacity-100">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCopyUrl(item.url);
                        }}
                        className="p-1.5 bg-white/90 rounded-lg text-[#1A1A1A] hover:bg-white transition-colors"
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
                        className="p-1.5 bg-red-500/90 rounded-lg text-white hover:bg-red-600 transition-colors"
                        title="Delete"
                      >
                        {deleteMedia.isPending ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* File Size Badge */}
                    <div className="absolute top-2 left-2 px-1.5 py-0.5 bg-white/80 rounded text-[10px] text-[#1A1A1A]/60">
                      {formatFileSize(item.size)}
                    </div>

                    {/* Selected Checkmark */}
                    {selected.has(item.objectName) && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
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
          <div className="flex items-center justify-between px-5 py-3 border-t border-[#C4BCB3]/10 shrink-0 bg-[#f5f3f0]/50">
            <span className="text-sm text-[#1A1A1A]/40">
              {total > 0
                ? `Showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, total)} of ${total}`
                : "No data"}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1 || isFetching}
                className="p-2 rounded-lg text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Page Pertama */}
              {page > 3 && (
                <>
                  <button
                    onClick={() => setPage(1)}
                    className="w-8 h-8 rounded-lg text-sm text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-colors"
                  >
                    1
                  </button>
                  {page > 4 && (
                    <span className="px-1 text-[#1A1A1A]/25">...</span>
                  )}
                </>
              )}

              {/* Page Sekitar */}
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => Math.abs(p - page) <= 2)
                .map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    disabled={isFetching}
                    className={`w-8 h-8 rounded-lg text-sm transition-colors ${
                      p === page
                        ? "bg-[#D4AF37] text-black font-extrabold"
                        : "text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0]"
                    }`}
                  >
                    {p}
                  </button>
                ))}

              {/* Page Terakhir */}
              {page < totalPages - 2 && (
                <>
                  {page < totalPages - 3 && (
                    <span className="px-1 text-[#1A1A1A]/25">...</span>
                  )}
                  <button
                    onClick={() => setPage(totalPages)}
                    className="w-8 h-8 rounded-lg text-sm text-[#1A1A1A]/50 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] transition-colors"
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages || isFetching}
                className="p-2 rounded-lg text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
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
