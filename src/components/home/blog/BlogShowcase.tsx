"use client";

import AppImage from "@/components/shared/AppImage";
import Reveal from "@/components/shared/Reveal";
import { useBlog } from "@/context/BlogProvider";
import { toFa } from "@/context/carLabels";
import { formatPersianDateTime } from "@/lib/utils";
import { ArrowLeft, BookOpen, Clock3, Newspaper } from "lucide-react";
import Link from "next/link";
import type { BlogPost } from "@/types/blog";

function PostImage({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  const image = post.media?.find((item) => item.kind === "image");

  if (image) {
    return (
      <AppImage
        src={image.url}
        alt={image.alt ?? post.title}
        width={featured ? 1200 : 320}
        height={featured ? 675 : 220}
        unoptimized
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-primary/15 via-muted to-accent/15 text-primary">
      {post.media?.some((item) => item.kind === "video") ? (
        <span className="rounded-full bg-background/85 px-3 py-1 text-xs font-700">
          ویدیو
        </span>
      ) : (
        <BookOpen size={featured ? 34 : 24} strokeWidth={1.5} />
      )}
    </div>
  );
}

function PostMeta({ post }: { post: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
      <span>{formatPersianDateTime(post.publishedAt)}</span>
      <span className="inline-flex items-center gap-1">
        <Clock3 size={13} />
        {toFa(post.readTime)} دقیقه مطالعه
      </span>
    </div>
  );
}

function FeaturedPost({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group card-elevated card-hover block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="aspect-[16/8] overflow-hidden bg-muted">
        <PostImage post={post} featured />
      </div>
      <div className="space-y-3 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-700 text-primary">
            <Newspaper size={13} />
            پیشنهاد خودروجو
          </span>
          {post.tags[0] && (
            <span className="text-xs text-muted-foreground">{post.tags[0]}</span>
          )}
        </div>
        <h3 className="text-lg font-800 leading-8 text-foreground transition-colors group-hover:text-primary sm:text-xl">
          {post.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-7 text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <PostMeta post={post} />
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-700 text-primary">
            خواندن
            <ArrowLeft
              size={14}
              className="rotate-180 transition-transform group-hover:-translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

function CompactPost({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group card-elevated card-hover flex min-h-32 items-center gap-4 overflow-hidden p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-muted sm:w-32">
        <PostImage post={post} />
      </div>
      <div className="min-w-0 space-y-2">
        {post.tags[0] && (
          <span className="block truncate text-xs font-700 text-accent">
            {post.tags[0]}
          </span>
        )}
        <h3 className="line-clamp-2 text-sm font-800 leading-6 text-foreground transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        <PostMeta post={post} />
      </div>
    </Link>
  );
}

export default function BlogShowcase() {
  const { posts, hydrated } = useBlog();
  const [featuredPost, ...otherPosts] = posts.slice(0, 3);

  return (
    <section
      className="max-w-screen-2xl mx-auto px-4 py-14 vazir-matn lg:px-8 xl:px-10"
      dir="rtl"
    >
      <Reveal>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="section-label mb-1">مجله خودروجو</p>
            <h2 className="text-2xl font-700 text-foreground">
              یادداشت‌های بازار
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">
              راهنمای خرید و تحلیل‌هایی که کمک می‌کنند با دید بازتری انتخاب کنید.
            </p>
          </div>
          <Link
            href="/blog"
            className="btn-secondary inline-flex shrink-0 items-center gap-2 text-sm"
          >
            همه مطالب
            <ArrowLeft size={15} className="rotate-180" />
          </Link>
        </div>
      </Reveal>

      {featuredPost ? (
        <div className="grid gap-4 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <FeaturedPost post={featuredPost} />
          </Reveal>
          <div className="grid content-start gap-4 md:col-span-5">
            {otherPosts.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.08}>
                <CompactPost post={post} />
              </Reveal>
            ))}
          </div>
        </div>
      ) : hydrated ? (
        <div className="card-elevated flex flex-col items-center gap-3 p-8 text-center">
          <BookOpen size={24} className="text-primary" />
          <p className="font-700 text-foreground">
            مطالب تازه به‌زودی منتشر می‌شوند
          </p>
          <Link
            href="/blog"
            className="text-sm font-700 text-primary hover:underline"
          >
            رفتن به وبلاگ
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-12" aria-hidden="true">
          <div className="h-72 animate-pulse rounded-2xl bg-muted md:col-span-7" />
          <div className="grid gap-4 md:col-span-5">
            <div className="h-32 animate-pulse rounded-2xl bg-muted" />
            <div className="h-32 animate-pulse rounded-2xl bg-muted" />
          </div>
        </div>
      )}
    </section>
  );
}
