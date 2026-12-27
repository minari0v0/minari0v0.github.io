import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BlogPost } from "@/lib/mdx"

interface RelatedPostsProps {
  category: string
  posts: BlogPost[]
}

export function RelatedPosts({ category, posts }: RelatedPostsProps) {
  return (
    <div className="mt-20 pt-10 border-t border-[#EAE2D7]">
      <h3 className="text-lg font-bold text-[#262322] mb-6 flex items-center">
        <span className="text-[#9E5A22] mr-1">스토리 - {category}</span> 의 다른 글
      </h3>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block p-5 rounded-2xl border border-[#EAE2D7] bg-white hover:border-[#C87D3B] hover:shadow-md transition-all duration-300"
            >
              <h4 className="font-bold text-[#262322] group-hover:text-[#9E5A22] transition-colors mb-2 line-clamp-1">
                {post.title}
              </h4>
              <p className="text-sm text-[#6E655E] line-clamp-2 mb-4 h-10 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center text-xs font-semibold text-[#9E5A22]">
                읽어보기 <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center bg-[#F5F0E8]/60 rounded-2xl border border-dashed border-[#DDD4C8] text-[#8C8076] text-sm">
          아직 이 카테고리에 다른 글이 없습니다.
        </div>
      )}
    </div>
  )
}