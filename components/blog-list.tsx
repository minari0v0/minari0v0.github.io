"use client"

import { useState } from "react"
import LoadingLink from "@/components/loading-link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { CategoryFilter } from "@/components/category-filter"

interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: Date
  image?: string
  category?: string
}

interface BlogListProps {
  posts: BlogPost[]
  categories: string[]
  counts: Record<string, number>
}

export function BlogList({ posts, categories, counts }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState("전체")

  const filteredPosts =
    activeCategory === "전체"
      ? posts
      : posts.filter((post) => (post.category || "General") === activeCategory)

  return (
    <>
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        counts={counts}
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <LoadingLink
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block h-full"
          >
            <article className="bg-white rounded-2xl border border-[#EAE2D7]/90 overflow-hidden shadow-[0_2px_10px_rgba(38,35,34,0.03)] hover:shadow-[0_16px_36px_rgba(38,35,34,0.09)] hover:border-[#D9C7B2] hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col">
              {/* 이미지 영역 */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#F3EDE4] border-b border-[#F0E9DF]">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                  unoptimized
                />
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/92 backdrop-blur-md text-[#262322] flex items-center justify-center shadow-md opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4 text-[#9E5A22]" />
                </div>
              </div>

              {/* 컨텐츠 영역 */}
              <div className="p-5 flex flex-col flex-1">
                <h2 className="text-[17px] font-bold text-[#262322] group-hover:text-[#9E5A22] transition-colors line-clamp-2 leading-snug mb-2 tracking-tight">
                  {post.title}
                </h2>

                <p className="text-sm text-[#6E655E] line-clamp-2 break-keep leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-3.5 border-t border-[#F0E9DF] flex items-center text-xs font-medium text-[#8C8076]">
                  <time>
                    {new Date(post.date).toLocaleDateString("ko-KR", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>

                  <span className="mx-2 text-[9px] text-[#D5C9B9]">●</span>

                  <span className="text-[#9E5A22] font-bold">
                    {post.category || "General"}
                  </span>
                </div>
              </div>
            </article>
          </LoadingLink>
        ))}
      </div>
    </>
  )
}
