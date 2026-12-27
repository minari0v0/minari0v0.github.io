import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

interface ProjectNode {
  slug: string
  title: string
}

interface ProjectNavigationProps {
  prevProject: ProjectNode | null
  nextProject: ProjectNode | null
}

export function ProjectNavigation({ prevProject, nextProject }: ProjectNavigationProps) {
  // 둘 다 없으면 섹션 자체를 렌더링하지 않음
  if (!prevProject && !nextProject) return null

  return (
    <div className="mt-20 pt-10 border-t border-[#EAE2D7]">
      <h3 className="text-lg font-bold text-[#262322] mb-6">다른 프로젝트 둘러보기</h3>
      
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        {/* 1. 이전 프로젝트 (더 과거) */}
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="flex-1 group flex items-center p-5 rounded-2xl border border-[#EAE2D7] bg-white hover:border-[#C87D3B] hover:shadow-md transition-all duration-300"
          >
            <div className="mr-4 bg-[#FAF8F5] p-2.5 rounded-xl group-hover:bg-[#F5E9DA] transition-colors">
              <ArrowLeft className="w-5 h-5 text-[#8C8076] group-hover:text-[#9E5A22]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#8C8076] mb-1 group-hover:text-[#9E5A22]">이전 프로젝트</span>
              <span className="font-bold text-[#262322] group-hover:text-[#9E5A22] line-clamp-1">
                {prevProject.title}
              </span>
            </div>
          </Link>
        ) : (
          <div className="flex-1 hidden md:block" />
        )}

        {/* 2. 다음 프로젝트 (더 최신) */}
        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="flex-1 group flex items-center justify-end text-right p-5 rounded-2xl border border-[#EAE2D7] bg-white hover:border-[#C87D3B] hover:shadow-md transition-all duration-300"
          >
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-[#8C8076] mb-1 group-hover:text-[#9E5A22]">다음 프로젝트</span>
              <span className="font-bold text-[#262322] group-hover:text-[#9E5A22] line-clamp-1">
                {nextProject.title}
              </span>
            </div>
            <div className="ml-4 bg-[#FAF8F5] p-2.5 rounded-xl group-hover:bg-[#F5E9DA] transition-colors">
              <ArrowRight className="w-5 h-5 text-[#8C8076] group-hover:text-[#9E5A22]" />
            </div>
          </Link>
        ) : (
          <div className="flex-1 hidden md:block" />
        )}
      </div>
    </div>
  )
}