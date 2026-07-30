"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Eye,
  Loader2,
  Upload,
  X,
  AlertTriangle,
} from "lucide-react";
import {
  useBlog,
  useCreateBlog,
  useUpdateBlog,
  useBlogCategories,
  useCreateBlogCategory,
  type BlogCategory,
} from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";
import Link from "next/link";
import RichTextEditor from "@/components/admin/RichTextEditor";
import MediaLibrary from "@/components/admin/MediaLibrary";
import AdminPortal from "@/components/admin/AdminPortal";

export default function BlogFormPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const isNew = slug === "new";

  const { data: blog, isLoading: loadingBlog, isError } = useBlog(
    isNew ? "" : slug
  );
  const createBlog = useCreateBlog();
  const updateBlog = useUpdateBlog();
  const isPending = createBlog.isPending || updateBlog.isPending;

  const { data: categories = [] } = useBlogCategories();
  const createCategory = useCreateBlogCategory();

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    excerpt: "",
    content: "",
    coverImage: "",
    published: false,
    categoryIds: [] as string[],
  });

  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState("");

  // Prefill form saat blog terload (edit mode)
  useEffect(() => {
    if (!isNew && blog) {
      setForm({
        title: blog.title || "",
        excerpt: blog.excerpt || "",
        content: blog.content || "",
        coverImage: blog.coverImage || "",
        published: blog.published || false,
        categoryIds:
          (blog as { categories?: { blogCategory: { id: string } }[] })?.categories?.map(
            (c) => c.blogCategory.id
          ) || [],
      });
    }
  }, [isNew, blog]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (isNew) {
        createBlog.mutate(form, {
          onSuccess: (res) => {
            const newSlug = (res as { blog?: { slug: string } })?.blog?.slug;
            if (newSlug)
              router.push(`/adminGoldenYellowTattoo/blogs/${newSlug}`);
            else router.push("/adminGoldenYellowTattoo/blogs");
          },
          onError: (err: Error) => {
            setError(err.message);
          },
        });
      } else {
        updateBlog.mutate(
          { slug, data: form },
          {
            onSuccess: () => router.push("/adminGoldenYellowTattoo/blogs"),
            onError: (err: Error) => {
              setError(err.message);
            },
          }
        );
      }
    },
    [isNew, slug, form, createBlog, updateBlog, router]
  );

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  // Select cover from media library
  const handleCoverSelect = useCallback((url: string) => {
    updateField("coverImage", url);
  }, []);

  // Remove cover
  const handleRemoveCover = () => {
    updateField("coverImage", "");
  };

  // Add category from modal
  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    setCategoryError("");
    try {
      const result = await createCategory.mutateAsync({
        name: newCategoryName.trim(),
        slug: newCategoryName
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-"),
      });
      // Auto-select the new category
      const createdId = (result as any)?.category?.id || (result as any)?.id;
      if (createdId) {
        setForm((prev) => ({
          ...prev,
          categoryIds: [...prev.categoryIds, createdId],
        }));
      }
      setNewCategoryName("");
      setCategoryModalOpen(false);
    } catch (err: unknown) {
      setCategoryError(err instanceof Error ? err.message : "Failed to add the category");
    }
  };

  const handlePreview = () => {
    sessionStorage.setItem(
      "blogPreview",
      JSON.stringify({
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        coverImage: form.coverImage,
      })
    );
    window.open(`/blogs/preview`, "_blank");
  };

  if (!isNew && loadingBlog) return <Loading message="Loading blog..." />;
  if (!isNew && isError) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-sm mb-4">
          The blog post was not found or an error occurred.
        </p>
        <Link
          href="/adminGoldenYellowTattoo/blogs"
          className="text-[11px] font-extrabold text-[#D4AF37] tracking-[0.1em] uppercase hover:underline"
        >
          Back to Blog List
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-5xl mx-auto px-2">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/adminGoldenYellowTattoo/blogs"
          className="w-8 h-8 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-all"
          title="Back"
        >
          <ArrowLeft size={18} />
        </Link>
        <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase flex-1">
          {isNew ? "New Blog" : "Edit Blog"}
        </h2>
        <button
          type="button"
          onClick={handlePreview}
          className="flex items-center gap-2 px-3 py-2 text-[11px] font-extrabold text-[#D4AF37] tracking-[0.1em] uppercase border border-[#D4AF37]/40 hover:bg-[#D4AF37]/10 transition-colors"
        >
          <Eye size={14} />
          Preview
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          <AlertTriangle size={16} />
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5 relative">
        {/* Loading overlay */}
        {isPending && (
          <div className="absolute inset-0 bg-white/60 rounded-lg z-10">
            <Loading message={isNew ? "Creating Blog Post..." : "Saving..."} />
          </div>
        )}

        {/* Title */}
        <div>
          <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
            Title
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => updateField("title", e.target.value)}
            required
            className="w-full border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
            placeholder="Enter blog title..."
          />
        </div>

        {/* Excerpt */}
        <div>
          <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
            Excerpt
          </label>
          <textarea
            value={form.excerpt}
            onChange={(e) => updateField("excerpt", e.target.value)}
            rows={2}
            className="w-full border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors resize-none"
            placeholder="Short description..."
          />
        </div>

        {/* Categories */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase">
              Categories
            </label>
            <button
              type="button"
              onClick={() => setCategoryModalOpen(true)}
              className="w-5 h-5 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-all text-xs font-bold"
              title="Add Category"
            >
              +
            </button>
          </div>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat: BlogCategory) => (
              <label
                key={cat.id}
                className={`cursor-pointer px-3 py-1.5 text-[11px] font-semibold border transition-colors ${
                  form.categoryIds.includes(cat.id)
                    ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                    : "bg-white text-[#1A1A1A]/70 border-[#C4BCB3]/40 hover:border-[#D4AF37]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={form.categoryIds.includes(cat.id)}
                  onChange={() => {
                    setForm((prev) => ({
                      ...prev,
                      categoryIds: prev.categoryIds.includes(cat.id)
                        ? prev.categoryIds.filter((id) => id !== cat.id)
                        : [...prev.categoryIds, cat.id],
                    }));
                  }}
                  className="sr-only"
                />
                {cat.name}
              </label>
            ))}
            {categories.length === 0 && (
              <span className="text-[11px] text-[#1A1A1A]/40 italic">
                No categories yet.{" "}
                <Link
                  href="/adminGoldenYellowTattoo/blog-categories"
                  className="text-[#D4AF37] hover:underline"
                >
                  Addkan di sini
                </Link>
              </span>
            )}
          </div>
        </div>

        {/* Cover Image */}
        <div>
          <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
            Cover Image
          </label>

          {/* Cover preview when present */}
          {form.coverImage && (
            <div className="relative mb-3 inline-block">
              <img
                src={form.coverImage}
                alt="Cover Preview"
                width={320}
                height={160}
                className="h-40 object-cover border border-[#C4BCB3]/20 rounded-lg"
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                onClick={handleRemoveCover}
                className="absolute top-1 right-1 p-1 bg-black/70 rounded-md text-red-400 hover:bg-red-500 hover:text-white transition-all"
                title="Delete cover"
              >
                <X size={14} />
              </button>
            </div>
          )}

          {/* Upload Cover Button */}
          <button
            type="button"
            onClick={() => setMediaLibraryOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-black text-[11px] font-extrabold tracking-[0.1em] uppercase hover:bg-[#c4a22e] transition-colors"
          >
            <Upload size={14} />
            {form.coverImage ? "Change Cover" : "Upload Cover"}
          </button>
        </div>

        {/* Content */}
        <div>
          <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
            Content
          </label>
          <RichTextEditor
            value={form.content}
            onChange={(val) => updateField("content", val)}
          />
        </div>

        {/* Published toggle */}
        <div className="flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => updateField("published", e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-[#C4BCB3]/40 peer-focus:outline-none peer-focus:ring-1 peer-focus:ring-[#D4AF37] rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#D4AF37]" />
          </label>
          <span className="text-[11px] font-extrabold text-[#1A1A1A]/60 tracking-[0.05em] uppercase">
            {form.published ? "Published" : "Draft"}
          </span>
        </div>

        {/* Submit */}
        <div className="flex gap-3 pt-4 border-t border-[#C4BCB3]/20">
          <Link
            href="/adminGoldenYellowTattoo/blogs"
            className="flex-1 py-2.5 text-center text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-[#D4AF37] hover:bg-[#c4a22e] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={14} />
                {isNew ? "Create Blog" : "Save Changes"}
              </>
            )}
          </button>
        </div>
      </form>

      {/* Media Library Modal */}
      {mediaLibraryOpen && (
        <AdminPortal>
          <MediaLibrary
            open={mediaLibraryOpen}
            onClose={() => setMediaLibraryOpen(false)}
            onSelect={handleCoverSelect}
            title="Cover Image"
          />
        </AdminPortal>
      )}

      {/* Add Category Modal */}
      {categoryModalOpen && (
        <AdminPortal>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
            onClick={() => setCategoryModalOpen(false)}
          >
            <div
              className="bg-white border border-[#C4BCB3]/40 rounded-2xl shadow-2xl p-6 w-full max-w-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
                  Add Category
                </h3>
                <button
                  type="button"
                  onClick={() => setCategoryModalOpen(false)}
                  className="w-7 h-7 flex items-center justify-center text-[#1A1A1A]/30 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-full transition-all"
                >
                  <X size={16} />
                </button>
              </div>

              {categoryError && (
                <div className="flex items-center gap-2 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 mb-3">
                  <AlertTriangle size={14} />
                  {categoryError}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase mb-1.5">
                    Category Name
                  </label>
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddCategory();
                      }
                    }}
                    autoFocus
                    className="w-full border border-[#C4BCB3]/60 rounded-none px-4 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 transition-colors"
                    placeholder="Enter category name..."
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setCategoryModalOpen(false)}
                    disabled={createCategory.isPending}
                    className="flex-1 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleAddCategory}
                    disabled={createCategory.isPending || !newCategoryName.trim()}
                    className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-[#D4AF37] hover:bg-[#c4a22e] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {createCategory.isPending ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Adding...
                      </>
                    ) : (
                      "Add Category"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </AdminPortal>
      )}
    </div>
  );
}
