"use client";

import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, Plus, Eye, Pencil, Trash2, Tag } from "lucide-react";
import { useBlogs, useDeleteBlog } from "@/hooks/useAdminQueries";
import Loading from "@/components/Loading";
import AdminPortal from "@/components/admin/AdminPortal";
import OptimizedImage from "@/components/ui/OptimizedImage";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BlogsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const { data, isLoading, isError, error } = useBlogs(page, search);
  const { mutate: deleteBlog, isPending: deleting } = useDeleteBlog();
  const router = useRouter();

  const blogs = data?.blogs ?? [];
  const totalPages = data?.totalPages ?? 1;

  const handleDelete = (slug: string) => {
    deleteBlog(slug, {
      onSuccess: () => setDeleteTarget(null),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <h2 className="text-xl font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase">
          Blog Management
        </h2>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/adminGoldenYellowTattoo/blog-categories"
            className="flex items-center gap-2 px-4 py-2 bg-transparent border border-[#C4BCB3]/40 text-[#1A1A1A]/60 text-[11px] font-extrabold tracking-[0.1em] uppercase rounded-none hover:text-[#D4AF37] hover:border-[#D4AF37]/40 transition-colors"
          >
            <Tag size={14} />
            Categories
          </Link>
          <Link
            href="/adminGoldenYellowTattoo/blogs/new"
            className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-white text-[11px] font-extrabold tracking-[0.1em] uppercase rounded-none hover:bg-[#c4a22e] transition-colors shadow-sm"
          >
            <Plus size={14} />
            New Blog
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="relative w-full sm:w-64">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C4BCB3]" />
        <input
          type="text"
          placeholder="Search blogs..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="bg-white border border-[#C4BCB3]/60 rounded-none pl-9 pr-4 py-2 text-sm text-[#1A1A1A] w-full focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 placeholder:text-[#C4BCB3] transition-colors"
        />
      </div>

      {/* Table */}
      <div className="bg-white border border-[#C4BCB3]/40 rounded-xl shadow-sm overflow-hidden">
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[#1A1A1A]/50 border-b border-[#C4BCB3]/30">
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Title</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase hidden sm:table-cell">Author</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase hidden md:table-cell">Date</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Status</th>
                <th className="p-3 font-extrabold text-[10px] tracking-[0.1em] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr
                  key={blog.id}
                  className="border-b border-[#C4BCB3]/20 text-[#1A1A1A]/80 hover:bg-[#C4BCB3]/10 transition-colors"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-2.5">
                      {blog.coverImage ? (
                        <div className="w-10 h-10 rounded overflow-hidden shrink-0 relative">
                          <OptimizedImage
                            src={blog.coverImage}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 rounded bg-[#C4BCB3]/20 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="font-extrabold text-[#1A1A1A] truncate max-w-[180px]">
                          {blog.title}
                        </p>
                        {blog.excerpt && (
                          <p className="text-[10px] text-[#1A1A1A]/40 truncate max-w-[180px]">
                            {blog.excerpt}
                          </p>
                        )}
                        {(blog as { categories?: { blogCategory: { name: string } }[] })?.categories?.length ? (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {(blog as { categories?: { blogCategory: { name: string } }[] }).categories!.map((c, i) => (
                              <span key={i} className="text-[9px] font-semibold px-1.5 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                                {c.blogCategory.name}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-[11px] text-[#1A1A1A]/60 hidden sm:table-cell">
                    {blog.author?.name || "-"}
                  </td>
                  <td className="p-3 text-[11px] text-[#1A1A1A]/60 hidden md:table-cell">
                    {new Date(blog.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="p-3">
                    <span
                      className={`text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                        blog.published
                          ? "text-emerald-500 border-emerald-500/50 bg-emerald-500/10"
                          : "text-orange-400 border-orange-500/50 bg-orange-500/10"
                      }`}
                    >
                      {blog.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/adminGoldenYellowTattoo/blogs/${blog.slug}`}
                        className="w-8 h-8 flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-lg transition-all"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </Link>
                      <button
                        onClick={() => setDeleteTarget(blog.slug)}
                        className="w-8 h-8 flex items-center justify-center text-[#1A1A1A]/40 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                      <Link
                        href={`/blogs/${blog.slug}`}
                        target="_blank"
                        className="w-8 h-8 hidden sm:flex items-center justify-center text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#C4BCB3]/20 rounded-lg transition-all"
                        title="Preview"
                      >
                        <Eye size={14} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile/Tablet Card View */}
        <div className="lg:hidden divide-y divide-[#C4BCB3]/20">
          {blogs.map((blog) => (
            <div key={blog.id} className="p-4 hover:bg-[#C4BCB3]/5 transition-colors">
              <div className="flex items-start gap-3 mb-3">
                {blog.coverImage ? (
                  <div className="w-14 h-14 rounded overflow-hidden shrink-0 relative">
                    <OptimizedImage
                      src={blog.coverImage}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded bg-[#C4BCB3]/20 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-extrabold text-[#1A1A1A] text-sm truncate">{blog.title}</p>
                  {blog.excerpt && (
                    <p className="text-[10px] text-[#1A1A1A]/40 mt-0.5 line-clamp-2">{blog.excerpt}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-[#1A1A1A]/50">
                    <span>{blog.author?.name || "-"}</span>
                    <span>·</span>
                    <span>{new Date(blog.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                  {(blog as { categories?: { blogCategory: { name: string } }[] })?.categories?.length ? (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {(blog as { categories?: { blogCategory: { name: string } }[] }).categories!.map((c, i) => (
                        <span key={i} className="text-[9px] font-semibold px-1.5 py-0.5 bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20">
                          {c.blogCategory.name}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
                <span
                  className={`shrink-0 text-[10px] font-extrabold tracking-[0.05em] uppercase px-2 py-0.5 rounded-full border ${
                    blog.published
                      ? "text-emerald-500 border-emerald-500/50 bg-emerald-500/10"
                      : "text-orange-400 border-orange-500/50 bg-orange-500/10"
                  }`}
                >
                  {blog.published ? "Published" : "Draft"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/adminGoldenYellowTattoo/blogs/${blog.slug}`}
                  className="flex items-center gap-1 text-[11px] font-extrabold text-[#D4AF37] uppercase tracking-[0.05em]"
                >
                  <Pencil size={13} /> Edit
                </Link>
                <button
                  onClick={() => setDeleteTarget(blog.slug)}
                  className="flex items-center gap-1 text-[11px] font-extrabold text-red-500 uppercase tracking-[0.05em]"
                >
                  <Trash2 size={13} /> Delete
                </button>
                <Link
                  href={`/blogs/${blog.slug}`}
                  target="_blank"
                  className="flex items-center gap-1 text-[11px] font-extrabold text-[#1A1A1A]/50 uppercase tracking-[0.05em]"
                >
                  <Eye size={13} /> Preview
                </Link>
              </div>
            </div>
          ))}
        </div>
        {blogs.length === 0 && !isLoading && (
          <div className="py-12 text-center text-[#C4BCB3] text-xs font-medium">
            No blogs found
          </div>
        )}
        {isLoading && <Loading message="Loading blogs..." />}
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

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <AdminPortal>
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-3 sm:p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="bg-white border border-[#C4BCB3]/40 rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-xs sm:max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base sm:text-lg font-extrabold text-[#1A1A1A] tracking-[0.1em] uppercase mb-2">
              Delete Blog
            </h3>
            <p className="text-sm text-[#1A1A1A]/60 mb-6">
              Are you sure you want to delete this blog? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="flex-1 py-2.5 text-[11px] font-extrabold text-[#1A1A1A]/50 tracking-[0.1em] uppercase border border-[#C4BCB3]/40 hover:bg-[#f5f3f0] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteTarget)}
                disabled={deleting}
                className="flex-1 py-2.5 text-[11px] font-extrabold text-white tracking-[0.1em] uppercase bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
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