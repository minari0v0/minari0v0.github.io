import LoadingLink from "@/components/loading-link"
import Image from "next/image"
import { Clock, Calendar, User, Users, ArrowUpRight } from "lucide-react"
import { calculateDuration, formatMonth } from "@/lib/date-utils"

interface ProjectCardProps {
  id: string
  title: string
  description: string
  image: string
  startDate: string | Date
  endDate?: string | Date
  tags?: string[]
  href: string
  hideDate?: boolean
  displayDate?: string
  contribution?: string
}

export function ProjectCard({
  title,
  description,
  image,
  startDate,
  endDate,
  tags = [],
  href,
  hideDate = false,
  displayDate,
  contribution,
}: ProjectCardProps) {
  const durationString = calculateDuration(startDate, endDate)
  const endDateStr = endDate ? formatMonth(endDate) : "진행 중"

  return (
    <LoadingLink
      href={href}
      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-[#EAE2D7]/90 shadow-[0_2px_10px_rgba(38,35,34,0.03)] hover:shadow-[0_16px_36px_rgba(38,35,34,0.09)] hover:border-[#D9C7B2] transition-all duration-300 hover:-translate-y-1.5 relative"
    >
      {/* 이미지 영역 (16:10 통일 비율) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EDE4] border-b border-[#F0E9DF]">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />

        {/* 기여도 뱃지 */}
        {contribution && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 bg-[#262322]/75 backdrop-blur-md border border-white/15 rounded-full shadow-sm z-10">
            {contribution.includes("100%") || contribution.includes("1인") ? (
              <User className="w-3 h-3 text-[#F4C47C]" />
            ) : (
              <Users className="w-3 h-3 text-[#F4C47C]" />
            )}
            <span className="text-[11px] font-bold text-[#FFFBF5] tracking-wide">
              {contribution}
            </span>
          </div>
        )}

        {/* 호버 시 부드럽게 나타나는 링크 화살표 */}
        <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/92 backdrop-blur-md text-[#262322] flex items-center justify-center shadow-md opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-10">
          <ArrowUpRight className="w-4 h-4 text-[#9E5A22]" />
        </div>
      </div>

      {/* 텍스트 영역 */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-[17px] font-bold text-[#262322] mb-2 line-clamp-1 group-hover:text-[#9E5A22] transition-colors tracking-tight">
          {title}
        </h3>

        <p className="text-sm text-[#6E655E] line-clamp-2 leading-relaxed mb-4 break-keep">
          {description}
        </p>

        <div className="flex-grow" />

        {/* 태그 영역 */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-[11px] font-semibold text-[#7A542E] bg-[#F5EFE6] border border-[#EAE0D2]/70 rounded-full whitespace-nowrap"
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className="px-2 py-0.5 text-[11px] font-semibold text-[#8C8076] bg-[#FAF8F5] border border-[#EAE2D7] rounded-full">
                +{tags.length - 4}
              </span>
            )}
          </div>
        )}

        {/* 하단 정보 영역 */}
        {!hideDate && (
          <div className="pt-3 border-t border-[#F0E9DF] text-xs text-[#8C8076] font-medium">
            {displayDate ? (
              <div className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1.5 text-[#C87D3B]" />
                <span>{displayDate}</span>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-[#C87D3B]" />
                  <span className="text-[#4A423C] font-semibold">{endDateStr}</span>
                </div>
                <div className="w-px h-2.5 bg-[#DDD4C8]" />
                <div className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-[#9E9389]" />
                  <span>{durationString} 소요</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </LoadingLink>
  )
}
