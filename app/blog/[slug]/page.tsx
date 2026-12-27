import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Calendar } from "lucide-react"
import { getBlogPost, getBlogPosts, getRelatedPosts } from "@/lib/mdx"
import { MDXRemote } from "next-mdx-remote/rsc"
import TableOfContents from "@/components/toc"
import { RelatedPosts } from "@/components/related-posts"
import { Comments } from "@/components/comments" // [NEW] 댓글 컴포넌트 추가

import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypePrettyCode from "rehype-pretty-code"
import remarkMath from "remark-math"
import rehypeKatex from "rehype-katex"
import Mermaid from "@/components/mermaid"
import { CustomPre } from "@/components/custom-pre"
import ImageCarousel from "@/components/image-carousel"

const prettyCodeOptions = {
  theme: "github-dark",
  keepBackground: false,
  defaultLang: "plaintext",
}

export async function generateStaticParams() {
  const posts = getBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return { title: "Post Not Found" }

  return {
    title: `${post.title} | minari0v0`,
    description: post.excerpt,
  }
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) notFound()

  // 연관 포스트 가져오기
  const relatedPosts = getRelatedPosts(slug, post.category)

  const dateDisplay = post.date instanceof Date 
    ? post.date.toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })
    : post.date;

  return (
    <div className="relative max-w-[1100px] mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px] gap-12">
        <article className="min-w-0">
          
          <header className="mb-10 border-b border-[#EAE2D7] pb-10">
            {/* 태그 */}
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags?.map((tag: string) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-bold text-[#9E5A22] bg-[#F5EFE6] border border-[#E7DAC8] rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 제목 */}
            <h1 className="text-3xl sm:text-4xl font-bold text-[#262322] mb-4 leading-tight break-keep tracking-tight">
              {post.title}
            </h1>
            
            {/* 날짜 및 카테고리 */}
            <div className="flex items-center text-[#73685F] font-medium mt-4 text-sm">
              <Calendar className="mr-2 h-4 w-4 text-[#C87D3B]" />
              <span>{dateDisplay}</span>
              
              {/* 구분점 */}
              <span className="mx-3 text-[#D5C9B9]">·</span>
              
              {/* 카테고리 */}
              <span className="text-[#9E5A22] font-bold">
                {post.category || "General"}
              </span>
            </div>
          </header>
          
          {/* 본문 영역 */}
          <div className="prose prose-lg max-w-none prose-headings:scroll-mt-24 prose-img:rounded-xl">
             <MDXRemote 
               source={post.content} 
               components={{ Mermaid, ImageCarousel, pre: CustomPre }}
               options={{
                 mdxOptions: {
                   remarkPlugins: [remarkGfm, remarkMath], 
                   rehypePlugins: [
                     rehypeSlug,
                     rehypeKatex, 
                     [rehypePrettyCode, prettyCodeOptions]
                   ],
                 },
               }}
             />
          </div>

          {/* 연관 글 섹션 */}
          <RelatedPosts category={post.category} posts={relatedPosts} />

          {/* [NEW] 댓글 기능 추가 */}
          <Comments />

          <div className="mt-10 flex justify-center">
            <Link
              href="/blog"
              className="inline-flex items-center px-6 py-3 rounded-full bg-white border border-[#EAE2D7] text-[#5C534C] font-semibold hover:bg-[#262322] hover:text-white hover:border-[#262322] transition-all duration-300 shadow-xs"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              목록으로 돌아가기
            </Link>
          </div>

        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-32">
            <TableOfContents />
          </div>
        </aside>
      </div>
    </div>
  )
}