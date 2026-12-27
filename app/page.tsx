import Image from "next/image"
import { getProjectPosts, getBlogPosts } from "@/lib/mdx"
import { ContentCarousel } from "@/components/content-carousel"
import { ProjectCard } from "@/components/project-card"
import { Reveal } from "@/components/reveal"

interface Project {
  slug: string
  title: string
  description: string
  thumbnail?: string
  startDate: string | Date
  endDate?: string | Date
  tags: string[]
  contribution?: string
}

interface Post {
  slug: string
  title: string
  excerpt: string
  image: string
  date: string | Date
}

export default function HomePage() {
  const allProjects = getProjectPosts() as unknown as Project[]

  // 종료일 기준 내림차순 정렬 (진행 중 프로젝트는 최상단)
  const sortedProjects = [...allProjects].sort((a, b) => {
    const dateA = a.endDate ? new Date(a.endDate).getTime() : new Date().getTime()
    const dateB = b.endDate ? new Date(b.endDate).getTime() : new Date().getTime()
    return dateB - dateA
  })

  const featuredProjects = sortedProjects.slice(0, 6)

  const allPosts = getBlogPosts()
  const recentPosts = allPosts.slice(0, 6) as unknown as Post[]

  return (
    <div className="flex flex-col">
      {/* Hero Section: 16:9 원화 비율을 최대한 살리고, 그라데이션 없이 좌측 여백에 타이포 배치 */}
      <section className="relative w-full h-[56.25vw] min-h-[430px] max-h-[720px] overflow-hidden border-b border-[#EAE2D7]">
        <Image
          src="/햇살 가득한 고양이의 아늑한 서재.png"
          alt="햇살 가득한 고양이의 아늑한 서재 배너"
          fill
          className="object-cover object-[70%_52%] sm:object-center"
          priority
          unoptimized
        />

        {/* 좌측 중간 식물 옆 여백 타이포그래피 (그라데이션 오버레이 없음) */}
        <div className="relative z-10 h-full max-w-[1100px] mx-auto px-6 flex items-center">
          <div className="max-w-lg -mt-6 sm:-mt-10 md:-mt-12 pl-1 sm:pl-6 md:pl-10">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold text-white tracking-[-0.03em] leading-none select-none [text-shadow:0_4px_26px_rgba(38,24,14,0.45),0_1px_5px_rgba(38,24,14,0.3)]">
              minari0v0
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#FFFBF5]/95 font-medium tracking-tight [text-shadow:0_2px_14px_rgba(38,24,14,0.48)]">
              기록하고, 성장하고, 공유하는 아늑한 서재
            </p>
          </div>
        </div>
      </section>

      {/* 1. 프로젝트 섹션 */}
      <section className="max-w-[1100px] mx-auto w-full px-6 pt-16 sm:pt-20 pb-14">
        <Reveal>
          <ContentCarousel
            eyebrow="Featured Works"
            title="프로젝트"
            viewAllHref="/projects"
          >
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                id={project.slug}
                title={project.title}
                description={project.description}
                image={project.thumbnail || "/placeholder.svg"}
                startDate={project.startDate}
                endDate={project.endDate}
                tags={project.tags}
                contribution={project.contribution}
                href={`/projects/${project.slug}`}
              />
            ))}
          </ContentCarousel>
        </Reveal>
      </section>

      {/* 2. 스토리 섹션 */}
      <section className="max-w-[1100px] mx-auto w-full px-6 pt-14 pb-24 border-t border-[#EAE2D7]/80">
        <Reveal delay={80}>
          <ContentCarousel
            eyebrow="Latest Writing"
            title="최신 스토리"
            viewAllHref="/blog"
          >
            {recentPosts.map((post) => (
              <ProjectCard
                key={post.slug}
                id={post.slug}
                title={post.title}
                description={post.excerpt}
                image={post.image || "/placeholder.svg"}
                startDate={post.date}
                displayDate={
                  post.date instanceof Date
                    ? post.date.toLocaleDateString("ko-KR")
                    : post.date
                }
                href={`/blog/${post.slug}`}
              />
            ))}
          </ContentCarousel>
        </Reveal>
      </section>
    </div>
  )
}
