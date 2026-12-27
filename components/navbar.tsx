"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import localFont from "next/font/local"
import { SearchBar, type SearchIndexItem } from "./search-bar"
import { cn } from "@/lib/utils"

// 로고 폰트 설정
const murukFont = localFont({
  src: "../app/fonts/KCC-Murukmuruk.ttf",
  display: "swap",
})

const navItems = [
  { href: "/about", label: "소개" },
  { href: "/projects", label: "프로젝트" },
  { href: "/blog", label: "스토리" },
]

interface NavbarProps {
  searchItems?: SearchIndexItem[]
}

export function Navbar({ searchItems = [] }: NavbarProps) {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  // 홈 최상단에서는 완전 투명, 스크롤하거나 서브 페이지에서는 웜 글래스모피즘 전환
  const isTransparent = isHome && !scrolled

  return (
    <header
      className={cn(
        "z-50 w-full transition-all duration-300 ease-out",
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0",
        isTransparent
          ? "bg-transparent border-b border-transparent"
          : "bg-[#FAF8F5]/82 backdrop-blur-xl border-b border-[#EAE2D7]/80 shadow-[0_4px_24px_rgba(38,35,34,0.04)]"
      )}
    >
      <nav className="max-w-[1100px] mx-auto flex h-16 items-center justify-between px-6">
        {/* [왼쪽 그룹] 로고 + 네비게이션 */}
        <div className="flex items-center gap-7 sm:gap-10">
          {/* 로고 */}
          <Link
            href="/"
            className={cn(
              "flex items-center justify-center px-3 py-1 rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-95",
              murukFont.className,
              isTransparent
                ? "bg-white/15 backdrop-blur-md border border-white/25 text-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
                : "bg-[#F3EDE4] border border-[#E6DDD0]/80 text-[#7D4518] hover:bg-[#EFE6D8]"
            )}
          >
            <span className="text-xl sm:text-2xl pt-0.5 tracking-wide">
              minari0v0
            </span>
          </Link>

          {/* 네비게이션 */}
          <div className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(item.href + "/")

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200",
                    isTransparent
                      ? isActive
                        ? "text-white bg-white/20 backdrop-blur-sm"
                        : "text-white/90 hover:text-white hover:bg-white/15 [text-shadow:0_1px_8px_rgba(38,24,14,0.35)]"
                      : isActive
                        ? "text-[#9E5A22] bg-[#C87D3B]/12"
                        : "text-[#6E655E] hover:text-[#262322] hover:bg-[#F3EDE4]/80"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>

        {/* [오른쪽 그룹] ⌘K 검색 트리거 */}
        <div className="flex items-center">
          <SearchBar isTransparent={isTransparent} items={searchItems} />
        </div>
      </nav>
    </header>
  )
}
