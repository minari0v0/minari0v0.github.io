"use client"

import React, { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"

interface ContentCarouselProps {
  eyebrow?: string
  title: string
  viewAllHref: string
  children: React.ReactNode
}

export function ContentCarousel({
  eyebrow,
  title,
  viewAllHref,
  children,
}: ContentCarouselProps) {
  const itemCount = React.Children.count(children)
  const showArrows = itemCount > 3

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  })

  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect)
      emblaApi.off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  return (
    <div className="w-full">
      {/* 1. 에디토리얼 헤더 영역 */}
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          {eyebrow && (
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87D3B] mb-1.5">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl sm:text-[1.75rem] font-bold text-[#262322] tracking-tight">
            {title}
          </h2>
        </div>

        {/* 우측 컨트롤 바 (전체보기 필 + 화살표) */}
        <div className="flex items-center gap-2.5">
          <Link
            href={viewAllHref}
            className="group inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#6E655E] bg-white border border-[#EAE2D7] hover:border-[#C87D3B] hover:text-[#9E5A22] shadow-[0_1px_4px_rgba(38,35,34,0.03)] transition-all"
          >
            전체보기
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {showArrows && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={scrollPrev}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#EAE2D7] text-[#6E655E] hover:bg-[#262322] hover:text-white hover:border-[#262322] shadow-[0_1px_4px_rgba(38,35,34,0.04)] transition-all active:scale-95 cursor-pointer"
                aria-label="이전 슬라이드"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#EAE2D7] text-[#6E655E] hover:bg-[#262322] hover:text-white hover:border-[#262322] shadow-[0_1px_4px_rgba(38,35,34,0.04)] transition-all active:scale-95 cursor-pointer"
                aria-label="다음 슬라이드"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. 슬라이드 영역 */}
      <div className="overflow-hidden -mx-4 px-4 py-4" ref={emblaRef}>
        <div className="flex touch-pan-y -ml-6">
          {React.Children.map(children, (child, index) => (
            <div
              key={index}
              className="flex-[0_0_100%] min-w-0 pl-6 md:flex-[0_0_50%] lg:flex-[0_0_33.33333%]"
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* 3. 슬라이드 인디케이터 */}
      {showArrows && (
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {Array.from({ length: itemCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`${idx + 1}번 카드로 이동`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                selectedIndex === idx
                  ? "w-6 bg-[#C87D3B]"
                  : "w-1.5 bg-[#DCD3C7] hover:bg-[#BFAEA0]"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
