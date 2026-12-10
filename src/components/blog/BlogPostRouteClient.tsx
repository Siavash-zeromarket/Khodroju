"use client";

import { BlogPostPage } from "@/components/blog/BlogPages";
import { useBlog } from "@/context/BlogProvider";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { BlogPost } from "@/types/blog";

export default function BlogPostRouteClient({ slug }: { slug: string }) {
  const { hydrated, getPostBySlug, loadPostBySlug } = useBlog();
  const post = getPostBySlug(slug);
  const [lookup, setLookup] = useState<{
    slug: string;
    status: "idle" | "loading" | "found" | "missing" | "error";
    post: BlogPost | null;
  }>({ slug: "", status: "idle", post: null });

  useEffect(() => {
    if (!hydrated || post) return;

    let active = true;
    setLookup({ slug, status: "loading", post: null });

    loadPostBySlug(slug)
      .then((loadedPost) => {
        if (active) {
          setLookup({
            slug,
            status: loadedPost ? "found" : "missing",
            post: loadedPost,
          });
        }
      })
      .catch((error) => {
        console.error("Failed to load blog post:", error);
        if (active) setLookup({ slug, status: "error", post: null });
      });

    return () => {
      active = false;
    };
  }, [hydrated, loadPostBySlug, post, slug]);

  const currentPost =
    post ?? (lookup.slug === slug ? lookup.post : null);

  if (
    !hydrated ||
    (!currentPost &&
      (lookup.slug !== slug ||
        lookup.status === "idle" ||
        lookup.status === "loading"))
  ) {
    return (
      <main className="pt-16 bg-background">
        <section
          className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 py-10"
          dir="rtl"
        >
          <div className="card-elevated p-6 text-sm text-muted-foreground">
            در حال بارگذاری نوشته...
          </div>
        </section>
      </main>
    );
  }

  if (!currentPost) {
    return (
      <main className="pt-16 bg-background">
        <section
          className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 py-10"
          dir="rtl"
        >
          <div className="card-elevated p-6 space-y-3 text-center">
            <h1 className="text-lg font-800 text-foreground">نوشته پیدا نشد</h1>
            <p className="text-sm text-muted-foreground">
              {lookup.status === "error"
                ? "بارگذاری نوشته با مشکل روبه‌رو شد. لطفاً دوباره تلاش کنید."
                : "ممکن است لینک تغییر کرده باشد یا این نوشته حذف شده باشد."}
            </p>
            <Link href="/blog" className="btn-secondary inline-flex text-sm">
              بازگشت به فید وبلاگ
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-16 bg-background">
      <BlogPostPage post={currentPost} />
    </main>
  );
}
