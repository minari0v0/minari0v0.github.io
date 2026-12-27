"use client"

import { useState, useRef, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { createPortal } from "react-dom"
import { Search, X, FolderKanban, BookOpen, ArrowUpRight, User, CornerDownLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SearchIndexItem {
  type: "project" | "post"
  slug: string
  title: string
  subtitle: string
  tags: string[]
  href: string
}

interface SearchBarProps {
  isTransparent?: boolean
  items?: SearchIndexItem[]
}

const QUICK_LINKS = [
  { label: "소개 페이지", desc: "프로필, 기술 스택, 프로젝트 타임라인", href: "/about", icon: User },
  { label: "모든 프로젝트", desc: "직접 설계하고 구현한 프로젝트 아카이브", href: "/projects", icon: FolderKanban },
  { label: "스토리 목록", desc: "개발과 기술에 대한 기록", href: "/blog", icon: BookOpen },
]

export function SearchBar({ isTransparent = false, items = [] }: SearchBarProps) {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [mounted, setMounted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  // ⌘K / Ctrl+K 단축키 및 ESC 닫기
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      } else if (e.key === "Escape") {
        setIsOpen(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  // 모달 열릴 때 인풋 포커스 및 바디 스크롤 잠금
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      const timer = setTimeout(() => inputRef.current?.focus(), 40)
      return () => {
        clearTimeout(timer)
        document.body.style.overflow = ""
      }
    } else {
      document.body.style.overflow = ""
      setQuery("")
    }
  }, [isOpen])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6)
  }, [query, items])

  const handleNavigate = (href: string) => {
    setIsOpen(false)
    router.push(href)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (query.trim()) {
      handleNavigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <>
      {/* 검색 트리거 버튼 (데스크탑 필 + ⌘K, 모바일 아이콘) */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "group inline-flex items-center gap-2.5 h-9 px-3 sm:px-3.5 rounded-full text-sm transition-all duration-200 cursor-pointer",
          isTransparent
            ? "bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
            : "bg-white/90 hover:bg-white border border-[#E5DDD2] hover:border-[#C87D3B]/60 text-[#6E655E] hover:text-[#262322] shadow-[0_1px_4px_rgba(38,35,34,0.03)]"
        )}
        aria-label="검색 열기"
      >
        <Search className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline text-xs font-medium opacity-85">검색...</span>
        <kbd
          className={cn(
            "hidden md:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded-md transition-colors",
            isTransparent
              ? "bg-white/20 text-white/95 border border-white/20"
              : "bg-[#F3EDE4] text-[#73685F] border border-[#E5DDD2]"
          )}
        >
          ⌘K
        </kbd>
      </button>

      {/* 커맨드 팔레트 검색 모달 */}
      {isOpen &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4 bg-[#1E1B1A]/45 backdrop-blur-sm animate-in fade-in duration-150"
            onClick={() => setIsOpen(false)}
          >
            <div
              className="w-full max-w-[580px] rounded-2xl bg-[#FAF8F5] border border-[#E5DDD2] shadow-[0_24px_70px_rgba(24,18,14,0.28)] overflow-hidden animate-in zoom-in-95 slide-in-from-top-3 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 상단 검색 입력 바 */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#EAE2D7]"
              >
                <Search className="w-5 h-5 text-[#C87D3B] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="프로젝트, 스토리, 기술 태그 검색..."
                  className="flex-1 bg-transparent text-[15px] text-[#262322] placeholder:text-[#9E9389] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="p-1 rounded-md text-[#9E9389] hover:text-[#262322] hover:bg-[#F3EDE4] transition-colors"
                    aria-label="입력 지우기"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 rounded-md text-[11px] font-semibold text-[#73685F] bg-[#F3EDE4] hover:bg-[#E8DFD2] transition-colors"
                >
                  ESC
                </button>
              </form>

              {/* 결과 또는 빠른 이동 영역 */}
              <div className="max-h-[58vh] overflow-y-auto p-3">
                {query.trim() ? (
                  filteredItems.length > 0 ? (
                    <div className="space-y-1">
                      <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9E9389]">
                        바로 이동 ({filteredItems.length})
                      </div>
                      {filteredItems.map((item) => (
                        <button
                          key={`${item.type}-${item.slug}`}
                          type="button"
                          onClick={() => handleNavigate(item.href)}
                          className="w-full group flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left hover:bg-white hover:shadow-[0_2px_10px_rgba(38,35,34,0.04)] border border-transparent hover:border-[#EAE2D7] transition-all cursor-pointer"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div className="mt-0.5 p-2 rounded-lg bg-[#F3EDE4] text-[#9E5A22] group-hover:bg-[#C87D3B] group-hover:text-white transition-colors shrink-0">
                              {item.type === "project" ? (
                                <FolderKanban className="w-4 h-4" />
                              ) : (
                                <BookOpen className="w-4 h-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-sm text-[#262322] group-hover:text-[#9E5A22] truncate transition-colors">
                                  {item.title}
                                </span>
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F3EDE4] text-[#73685F] shrink-0">
                                  {item.type === "project" ? "프로젝트" : "스토리"}
                                </span>
                              </div>
                              <p className="text-xs text-[#73685F] truncate mt-0.5">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#B5AAA0] group-hover:text-[#C87D3B] shrink-0 transition-colors" />
                        </button>
                      ))}

                      {/* 전체 검색 페이지로 이동 */}
                      <button
                        type="button"
                        onClick={() =>
                          handleNavigate(`/search?q=${encodeURIComponent(query.trim())}`)
                        }
                        className="w-full mt-2 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F3EDE4]/70 hover:bg-[#EFE6D8] text-xs font-semibold text-[#7D4518] transition-colors cursor-pointer"
                      >
                        <span>&apos;{query.trim()}&apos; 전체 검색 결과 보기</span>
                        <span className="inline-flex items-center gap-1 opacity-80">
                          Enter <CornerDownLeft className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  ) : (
                    <div className="py-10 text-center">
                      <p className="text-sm text-[#73685F]">
                        &apos;{query}&apos;와 일치하는 글이 바로 보이지 않아요.
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          handleNavigate(`/search?q=${encodeURIComponent(query.trim())}`)
                        }
                        className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#262322] text-white text-xs font-semibold hover:bg-[#C87D3B] transition-colors cursor-pointer"
                      >
                        전체 검색 페이지에서 찾기
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )
                ) : (
                  <div className="space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9E9389]">
                      빠른 탐색
                    </div>
                    {QUICK_LINKS.map((link) => {
                      const Icon = link.icon
                      return (
                        <button
                          key={link.href}
                          type="button"
                          onClick={() => handleNavigate(link.href)}
                          className="w-full group flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl text-left hover:bg-white border border-transparent hover:border-[#EAE2D7] transition-all cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-[#F3EDE4] text-[#9E5A22] group-hover:bg-[#C87D3B] group-hover:text-white transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-[#262322] group-hover:text-[#9E5A22] transition-colors">
                                {link.label}
                              </div>
                              <div className="text-xs text-[#73685F]">{link.desc}</div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#B5AAA0] group-hover:text-[#C87D3B] transition-colors" />
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
