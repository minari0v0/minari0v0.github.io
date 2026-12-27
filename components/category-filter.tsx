"use client"

import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  categories: string[]
  activeCategory: string
  onSelect: (category: string) => void
  counts: Record<string, number>
}

export function CategoryFilter({
  categories,
  activeCategory,
  onSelect,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-10">
      {categories.map((category) => {
        const isActive = activeCategory === category

        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ease-in-out border cursor-pointer",
              isActive
                ? "bg-[#C87D3B] text-white border-[#C87D3B] shadow-[0_4px_14px_rgba(200,125,59,0.28)]"
                : "bg-white text-[#6E655E] border-[#EAE2D7] hover:border-[#C87D3B] hover:text-[#9E5A22]"
            )}
          >
            {category}
            <span
              className={cn(
                "ml-1.5 text-xs font-bold",
                isActive ? "text-[#FFF1DC]" : "text-[#B5AAA0]"
              )}
            >
              ({counts[category]})
            </span>
          </button>
        )
      })}
    </div>
  )
}
