"use client";

import {
  X,
  Upload,
  Trash2,
  Loader2,
  Image as ImageIcon,
  Video as VideoIcon,
  Check,
  AlertTriangle,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { toProxyUrl } from "@/lib/media-utils";

interface MediaItem {
  name: string;
  url: string;
  size: number;
  lastModified: Date;
}

interface MediaLibraryProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  title?: string;
  prefix?: string;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isVideo(url: string): boolean {
  return /\.(mp4|webm|ogg)$/i.test(url);
}

export default function MediaLibrary({
  open,
  onClose,
  onSelect,
  title = "Media Library",
  prefix = "blog/",
}: MediaLibraryProps) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/media?prefix=${encodeURIComponent(prefix)}&max=60`);
      if (!res.ok) throw new Error("Gagal load media");
      const data = await res.json();
      // Konversi semua URL ke proxy URL agar selalu bisa diakses dari browser
      const itemsWithProxy = (data.items || []).map((item: MediaItem) => ({
        ...item,
        url: toProxyUrl(item.url) || item.url,
      }));
      setItems(itemsWithProxy);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  }, [prefix]);

  useEffect(() => {
    if (open) {
      fetchItems();
      setSelectedUrl(null);
      setDeleteTarget(null);
    }
  }, [open, fetchItems]);

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      e.target.value = "";

      // Validate video size: max 2MB
      if (file.type.startsWith("video/") && file.size > 2 * 1024 * 1024) {
        setError("Ukuran video maksimal 2MB");
        return;
      }

      setUploading(true);
      setError(null);
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("prefix", prefix);
        const res = await fetch("/api/admin/upload-image", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.error || "Upload gagal");
        }
        const uploaded = await res.json();

        // Gunakan proxy URL untuk preview agar selalu kompatibel dengan browser
        const proxyUrl = toProxyUrl(uploaded.url) || uploaded.url;

        setItems((prev) => [
          {
            name: uploaded.objectName || uploaded.name,
            url: proxyUrl,
            size: uploaded.size || file.size,
            lastModified: new Date(),
          },
          ...prev,
        ]);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Upload gagal");
      } finally {
        setUploading(false);
      }
    },
    [prefix]
  );

  const handleDelete = useCallback(async (objectName: string) => {
    setDeleting(true);
    try {
      const res = await fetch(
        `/api/admin/media?objectName=${encodeURIComponent(objectName)}`,
        { method: "DELETE" }
      );
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Gagal hapus");
      }
      setItems((prev) => prev.filter((item) => item.name !== objectName));
      if (selectedUrl) {
        const selected = items.find((i) => i.name === objectName);
        if (selected?.url === selectedUrl) {
          setSelectedUrl(null);
        }
      }
      setDeleteTarget(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Gagal hapus");
    } finally {
      setDeleting(false);
    }
  }, [items, selectedUrl]);

  const handleConfirm = () => {
    if (selectedUrl) {
      // Kirim URL proxy agar kompatibel dengan next/image
      const proxyUrl = toProxyUrl(selectedUrl) || selectedUrl;
      onSelect(proxyUrl);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-[#1A1A1A]/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#C4BCB3]/30 rounded-2xl shadow-xl w-full max-w-4xl max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#C4BCB3]/20">
          <div>
            <h3 className="text-sm font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
              {title}
            </h3>
            <p className="text-[10px] text-[#1A1A1A]/50 mt-0.5">
              Upload atau pilih gambar/video dari library
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#f5f3f0] rounded-lg transition-colors"
            title="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-[#C4BCB3]/10 bg-[#f5f3f0]/50">
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-black text-[11px] font-extrabold tracking-[0.1em] uppercase hover:bg-[#c4a22e] transition-colors disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload size={14} />
                Upload
              </>
            )}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp,image/svg+xml,video/mp4,video/webm,video/ogg"
            onChange={handleUpload}
            className="hidden"
          />
          {selectedUrl && (
            <p className="text-[11px] text-[#D4AF37] font-extrabold truncate max-w-[240px]">
              Selected: {selectedUrl.split("/").pop()}
            </p>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="mx-6 mt-3 flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-red-600 text-[11px]">
            <AlertTriangle size={14} />
            {error}
            <button
              onClick={() => setError(null)}
              className="ml-auto text-red-400 hover:text-red-600"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#f5f3f0]/30">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 size={32} className="animate-spin text-[#D4AF37]" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-[#1A1A1A]/40">
              <ImageIcon size={48} className="mb-3 opacity-30" />
              <p className="text-sm font-semibold text-[#1A1A1A]/50">
                Belum ada media
              </p>
              <p className="text-[10px] mt-1 text-[#1A1A1A]/30">
                Upload gambar/video untuk memulai
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
              {items.map((item) => {
                const isSelected = selectedUrl === item.url;
                const video = isVideo(item.url);
                return (
                  <div
                    key={item.name}
                    onClick={() =>
                      setSelectedUrl(isSelected ? null : item.url)
                    }
                    className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all bg-white ${
                      isSelected
                        ? "border-[#D4AF37] ring-2 ring-[#D4AF37]/30 shadow-md"
                        : "border-[#C4BCB3]/20 hover:border-[#C4BCB3]/60 hover:shadow-sm"
                    }`}
                  >
                    <div className="aspect-square bg-[#f5f3f0] relative">
                      {video ? (
                        <>
                          <video
                            src={item.url}
                            className="w-full h-full object-cover"
                            muted
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <VideoIcon size={24} className="text-white drop-shadow-md opacity-70" />
                          </div>
                        </>
                      ) : (
                        <img
                          src={item.url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      )}
                    </div>
                    {isSelected && (
                      <div className="absolute inset-0 bg-[#D4AF37]/20 flex items-center justify-center">
                        <Check
                          size={28}
                          className="text-[#D4AF37] drop-shadow-md"
                        />
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/40 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-[9px] text-white truncate font-medium">
                        {item.name.split("/").pop() || item.name}
                      </p>
                      <p className="text-[9px] text-[#C4BCB3]">
                        {formatSize(item.size)}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget(item.name);
                      }}
                      className="absolute top-1 right-1 p-1 bg-white/90 rounded-md text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                      title="Delete"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {selectedUrl && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#C4BCB3]/20 bg-[#f5f3f0]/50">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-[#f5f3f0] transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleConfirm}
              className="px-5 py-2.5 text-[11px] font-extrabold text-black tracking-[0.1em] uppercase bg-[#D4AF37] hover:bg-[#c4a22e] transition-colors"
            >
              Pilih Media
            </button>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteTarget && (
          <div className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-sm flex items-center justify-center z-10 rounded-2xl">
            <div className="bg-white border border-[#C4BCB3]/30 rounded-xl p-6 max-w-xs text-center shadow-xl">
              <Trash2 size={32} className="mx-auto text-red-400 mb-2" />
              <p className="text-sm text-[#1A1A1A] font-bold mb-1">
                Hapus media ini?
              </p>
              <p className="text-[11px] text-[#1A1A1A]/50 mb-4">
                Tindakan ini tidak bisa dibatalkan.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteTarget(null)}
                  disabled={deleting}
                  className="flex-1 py-2 text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.05em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] hover:text-[#1A1A1A] transition-colors"
                >
                  Batal
                </button>
                <button
                  onClick={() => handleDelete(deleteTarget)}
                  disabled={deleting}
                  className="flex-1 py-2 text-[10px] font-extrabold text-white tracking-[0.05em] uppercase bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-1"
                >
                  {deleting ? (
                    <Loader2 size={12} className="animate-spin" />
                  ) : null}
                  Hapus
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}