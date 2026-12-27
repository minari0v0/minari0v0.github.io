import type React from "react"
import type { Metadata } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { getBlogPosts, getProjectPosts } from "@/lib/mdx"
import "./globals.css"
import "katex/dist/katex.min.css"

// 폰트 설정
const paperlogy = localFont({
  src: [
    { path: "./fonts/Paperlogy-4Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Paperlogy-5Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Paperlogy-7Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-paperlogy",
  display: "swap",
})

export const metadata: Metadata = {
  title: "minari0v0's blog",
  description: "프로젝트와 스토리를 기록하는 개발자 아카이브",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // ⌘K 커맨드 팔레트용 경량 검색 인덱스 생성 (빌드 타임 정적 주입)
  const projects = getProjectPosts().map((p) => ({
    type: "project" as const,
    slug: p.slug,
    title: p.title,
    subtitle: p.description || "",
    tags: p.tags || [],
    href: `/projects/${p.slug}`,
  }))

  const posts = getBlogPosts().map((p) => ({
    type: "post" as const,
    slug: p.slug,
    title: p.title,
    subtitle: p.excerpt || "",
    tags: p.tags || [],
    href: `/blog/${p.slug}`,
  }))

  const searchItems = [...projects, ...posts]

  return (
    <html lang="ko">
      <body className={`${paperlogy.variable} antialiased min-h-screen flex flex-col bg-[#FAF8F5] text-[#262322] selection:bg-[#C87D3B]/20 selection:text-[#262322]`}>
        <Navbar searchItems={searchItems} />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
