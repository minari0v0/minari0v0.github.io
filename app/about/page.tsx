import type React from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Mail,
  Award,
  Car,
  Linkedin,
  Server,
  Layout,
  Cpu,
  Wrench,
  Sparkles,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

export const metadata = {
  title: "소개 | minari0v0",
  description: "개발자 minari0v0의 포트폴리오 및 소개",
}

const skillIcons: { [key: string]: React.ReactNode } = {
  // Frontend
  React: (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg"
      alt="React"
      className="w-5 h-5"
    />
  ),
  "Next.js": (
    <img
      src="https://cdn.simpleicons.org/nextdotjs/262322"
      alt="Next.js"
      className="w-5 h-5"
    />
  ),
  TypeScript: (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg"
      alt="TypeScript"
      className="w-5 h-5"
    />
  ),
  "Tailwind CSS": (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/d/d5/Tailwind_CSS_Logo.svg"
      alt="Tailwind CSS"
      className="w-5 h-5"
    />
  ),
  "Vue.js": (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vuejs/vuejs-original.svg"
      alt="Vue.js"
      className="w-5 h-5"
    />
  ),

  // Backend
  Python: (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg"
      alt="Python"
      className="w-5 h-5"
    />
  ),
  Flask: (
    <img
      src="https://cdn.simpleicons.org/flask/262322"
      alt="Flask"
      className="w-5 h-5"
    />
  ),
  FastAPI: (
    <img
      src="https://cdn.simpleicons.org/fastapi/009688"
      alt="FastAPI"
      className="w-5 h-5"
    />
  ),
  Java: (
    <img
      src="https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg"
      alt="Java"
      className="w-5 h-5"
    />
  ),
  MySQL: (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg"
      alt="MySQL"
      className="w-5 h-5"
    />
  ),

  // AI & Data
  YOLOv11: (
    <img
      src="https://cdn.simpleicons.org/ultralytics/0083FD"
      alt="YOLOv11"
      className="w-5 h-5"
    />
  ),
  "Gemini API": <Sparkles className="w-5 h-5 text-[#9E5A22]" />,

  // Tools
  "Git/GitHub": (
    <img
      src="https://www.vectorlogo.zone/logos/git-scm/git-scm-icon.svg"
      alt="Git"
      className="w-5 h-5"
    />
  ),
  Docker: (
    <img
      src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg"
      alt="Docker"
      className="w-5 h-5"
    />
  ),
  "VS Code": (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg"
      alt="VS Code"
      className="w-5 h-5"
    />
  ),
}

const skillCategories = [
  {
    title: "Frontend",
    subtitle: "인터랙티브 웹 & UI 엔지니어링",
    icon: Layout,
    skills: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    subtitle: "API 설계 & 데이터 모델링",
    icon: Server,
    skills: ["Python", "Flask", "FastAPI", "Java", "MySQL"],
  },
  {
    title: "AI & Data",
    subtitle: "비전 추론 & LLM 서비스 연동",
    icon: Cpu,
    skills: ["YOLOv11", "Gemini API"],
  },
  {
    title: "Tools & DevOps",
    subtitle: "협업 워크플로우 & 컨테이너 환경",
    icon: Wrench,
    skills: ["Docker", "Git/GitHub", "VS Code"],
  },
]

interface TimelineProject {
  title: string
  period: string
  tags: string[]
  summary: string
  href?: string
  featured?: boolean
}

const timelineProjects: TimelineProject[] = [
  {
    title: "PickPl (픽플)",
    period: "2026.05 - 2026.07",
    tags: ["Next.js", "Spring Boot", "TypeScript", "MySQL", "Redis", "Gemini API", "Playwright"],
    summary:
      "기존의 평점이나 위치 검색에서 벗어나, 공간의 '감성 무드'로 나만의 장소를 탐색하는 AI 기반 공간 룩북 플랫폼입니다. 방문자 리뷰와 이미지 데이터를 AI로 분석해 무드 태그를 생성하고, 피드형 UI와 날씨·취향 기반 추천으로 원하는 분위기의 공간을 직관적으로 발견할 수 있도록 구현했습니다.",
    href: "/projects/pickpl",
    featured: true,
  },
  {
    title: "개인 포트폴리오 블로그 개발",
    period: "2026.01 - 2026.02",
    tags: ["Next.js 16", "MDX", "Tailwind CSS"],
    summary:
      "오직 글의 가치에만 몰입할 수 있도록 미니멀하게 설계된 정적 블로그입니다. Next.js App Router와 MDX를 도입해 빠른 로딩 속도와 SEO 최적화를 구현했고, Giscus 댓글과 반응형 디자인까지 한 땀 한 땀 다듬어 구축했습니다.",
  },
  {
    title: "PassCheckers (AI 여행 도우미)",
    period: "2025.03 - 2025.12",
    tags: ["Team Leader", "YOLOv11", "TensorRT", "Vue.js", "Flask"],
    summary:
      "YOLOv11 기반 수하물 분류 및 여행 가이드 플랫폼을 개발했습니다. 팀 리더로서 TensorRT 추론 가속화와 Vue.js·Flask 기반 풀스택 아키텍처를 설계했습니다.",
    href: "/projects/passcheckers",
  },
  {
    title: "신용카드 사기 탐지 AI 대시보드",
    period: "2025.10 - 2025.12",
    tags: ["Isolation Forest", "SMOTE", "FastAPI", "React"],
    summary:
      "극도로 불균형한 금융 데이터셋(사기 거래 비율 0.17%)에서 이상 거래를 실시간 탐지하는 AI 모니터링 대시보드입니다. Isolation Forest와 SMOTE로 탐지 성능을 최적화하고 FastAPI 백엔드와 React 대시보드를 연동했습니다.",
    href: "/projects/anomaly-dashboard",
  },
  {
    title: "텅장수강러 (대학 생활 플랫폼)",
    period: "2025.04 - 2025.06",
    tags: ["Java Servlet/JSP", "MVC", "MySQL"],
    summary:
      "대학생들의 필수 앱인 '에브리타임'을 참고해 직접 구현해 본 대학 생활 올인원 서비스입니다. 외부 프레임워크 없이 순수 Java Servlet/JSP와 표준 MVC 패턴만으로 백엔드부터 프론트엔드까지 탄탄하게 구축했습니다.",
    href: "/projects/tungzang",
  },
  {
    title: "Java 소켓 오목 게임",
    period: "2024.10 - 2024.12",
    tags: ["Java Swing", "Socket Programming", "Multi-threading", "MySQL"],
    summary:
      "프레임워크 없이 순수 Java와 TCP/IP 소켓만으로 멀티 스레딩 게임 서버를 바닥부터 설계했습니다. synchronized 기반 동시성 제어와 자체 통신 프로토콜로 안정적인 실시간 대전을 구현하고, Swing 커스텀 렌더링으로 게임 UI와 채팅 시스템을 완성했습니다.",
    href: "/projects/java-omok",
  },
]

function SectionHeading({
  number,
  eyebrow,
  title,
}: {
  number: string
  eyebrow: string
  title: string
}) {
  return (
    <div className="mb-8">
      <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C87D3B] mb-2">
        <span>{number}</span>
        <span className="w-4 h-px bg-[#D9C4AA]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-2xl sm:text-[1.75rem] font-bold text-[#262322] tracking-tight">
        {title}
      </h2>
    </div>
  )
}

export default function AboutPage() {
  return (
    <div className="max-w-[1040px] mx-auto px-6 pt-12 pb-24">
      {/* 1. 프로필 섹션 (Bento Editorial Grid) */}
      <Reveal>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-24 items-stretch">
          {/* 왼쪽: 캐릭터 포트레이트 카드 (원본 2:3 비율 유지로 잘림 방지) */}
          <div className="lg:col-span-4 relative w-full max-w-[340px] lg:max-w-none mx-auto aspect-[2/3] rounded-3xl overflow-hidden border border-[#E5DACB] bg-[#EFE7DC] shadow-[0_12px_36px_rgba(38,35,34,0.06)] group">
            <Image
              src="/me_character.png"
              alt="minari0v0 프로필 캐릭터"
              fill
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority
            />
          </div>

          {/* 오른쪽: 에디토리얼 소개 + 소셜 벤토 타일 */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* 메인 소개 카드 */}
            <div className="flex-1 flex flex-col justify-center bg-white rounded-3xl p-8 sm:p-10 border border-[#EAE2D7] shadow-[0_2px_16px_rgba(38,35,34,0.03)]">
              <h1 className="text-3xl sm:text-4xl md:text-[2.65rem] font-bold text-[#262322] mb-5 leading-[1.2] tracking-tight break-keep">
                빠르게 만들고, <br />
                <span className="relative inline-block">
                  <span className="relative z-10">깊게 다듬습니다.</span>
                  <span className="absolute bottom-1 left-0 w-full h-3 bg-[#F4C47C]/50 rounded-sm -z-0" />
                </span>
              </h1>

              <p className="text-[#5C534C] text-[15.5px] sm:text-[16.5px] leading-[1.8] break-keep">
                아이디어를 현실로 만드는 시간은 짧게, 완성도를 높이는 고민은 깊게
                가져갑니다. 웹의 근간이 되는 기술부터 최신 AI 트렌드까지 유연하게
                흡수하며, 사용자에게 감동을 줄 수 있는 &apos;쓸모 있는
                서비스&apos;를 만듭니다.
              </p>
            </div>

            {/* 하단 소셜 벤토 타일 (3열) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {/* GitHub */}
              <a
                href="https://github.com/minari0v0"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-[#262322] text-white border border-[#262322] hover:bg-[#342F2D] hover:-translate-y-1 transition-all duration-200 shadow-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/25 shrink-0">
                    <Image
                      src="https://avatars.githubusercontent.com/u/144759680?v=4&size=64"
                      alt="minari0v0"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-white/65 font-medium">
                      GitHub
                    </div>
                    <div className="text-sm font-bold truncate">minari0v0</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#F4C47C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/minari0v0/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl bg-white text-[#262322] border border-[#EAE2D7] hover:border-[#C87D3B]/70 hover:-translate-y-1 transition-all duration-200 shadow-[0_2px_8px_rgba(38,35,34,0.03)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#8C8076] font-medium">
                      LinkedIn
                    </div>
                    <div className="text-sm font-bold truncate">Profile</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B5AAA0] group-hover:text-[#C87D3B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>

              {/* Email */}
              <a
                href="mailto:cc360653@gmail.com"
                className="group flex items-center justify-between p-4 rounded-2xl bg-[#F5EFE6] text-[#262322] border border-[#E7DAC8] hover:border-[#C87D3B] hover:-translate-y-1 transition-all duration-200 shadow-[0_2px_8px_rgba(38,35,34,0.03)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white text-[#9E5A22] flex items-center justify-center shadow-xs shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-[#8C8076] font-medium">
                      Email
                    </div>
                    <div className="text-sm font-bold truncate">Contact</div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#9E5A22]/70 group-hover:text-[#9E5A22] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2. Skills 섹션 (Bento Grid) */}
      <Reveal>
        <section className="mb-24">
          <SectionHeading number="01" eyebrow="Tech Stack" title="Skills" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {skillCategories.map((cat) => {
              const Icon = cat.icon
              return (
                <div
                  key={cat.title}
                  className="group bg-white p-7 rounded-3xl border border-[#EAE2D7] shadow-[0_2px_12px_rgba(38,35,34,0.025)] hover:border-[#D9C4AA] hover:shadow-[0_12px_30px_rgba(38,35,34,0.06)] transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-[#F5EFE6] text-[#9E5A22] flex items-center justify-center group-hover:bg-[#C87D3B] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#262322] leading-tight">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#8C8076] mt-0.5">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FAF8F5] text-[#3B3532] font-semibold rounded-xl text-sm border border-[#EAE2D7] hover:border-[#C87D3B]/70 hover:bg-[#F5E9DA]/60 transition-colors cursor-default"
                      >
                        {skillIcons[skill] || (
                          <span className="w-5 h-5 bg-[#DDD4C8] rounded-full" />
                        )}
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </Reveal>

      {/* 3. Projects 섹션 (인터랙티브 카드 타임라인) */}
      <Reveal>
        <section className="mb-24">
          <SectionHeading
            number="02"
            eyebrow="Archive & Experience"
            title="Projects"
          />

          <div className="relative pl-6 sm:pl-8 border-l-2 border-[#E7DDD0] ml-2 space-y-5">
            {timelineProjects.map((project, index) => {
              const CardContent = (
                <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#EAE2D7] shadow-[0_2px_10px_rgba(38,35,34,0.025)] group-hover:border-[#C87D3B]/65 group-hover:shadow-[0_12px_32px_rgba(38,35,34,0.07)] group-hover:-translate-y-0.5 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-[#262322] group-hover:text-[#9E5A22] transition-colors">
                        {project.title}
                      </h3>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          project.featured
                            ? "bg-[#C87D3B]/15 text-[#9E5A22]"
                            : "bg-[#F3EDE4] text-[#73685F]"
                        }`}
                      >
                        {project.period}
                      </span>
                    </div>

                    {project.href && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#9E5A22] opacity-80 group-hover:opacity-100 shrink-0">
                        자세히 보기
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    )}
                  </div>

                  <p className="text-[#5C534C] text-[14.5px] sm:text-[15px] leading-[1.75] break-keep mb-4">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 text-[11px] font-semibold text-[#7A542E] bg-[#FAF8F5] border border-[#EAE2D7] rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )

              return (
                <Reveal key={project.title} delay={index * 45} className="relative">
                  {/* 타임라인 노드 */}
                  <div
                    className={`absolute -left-[33px] sm:-left-[41px] top-7 w-4 h-4 rounded-full border-[3px] transition-colors ${
                      project.featured
                        ? "bg-[#FAF8F5] border-[#C87D3B] ring-4 ring-[#C87D3B]/15"
                        : "bg-[#FAF8F5] border-[#CBBBA8]"
                    }`}
                  />

                  {project.href ? (
                    <Link href={project.href} className="group block">
                      {CardContent}
                    </Link>
                  ) : (
                    <div className="group">{CardContent}</div>
                  )}
                </Reveal>
              )
            })}
          </div>
        </section>
      </Reveal>

      {/* 4. Education 섹션 */}
      <Reveal>
        <section className="mb-20">
          <SectionHeading number="03" eyebrow="Academic" title="Education" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 안양대학교 */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-[#EAE2D7] shadow-[0_2px_10px_rgba(38,35,34,0.025)] hover:border-[#D9C4AA] transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-[#F5EFE6] text-[#9E5A22] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#262322]">
                    안양대학교
                  </h3>
                  <span className="text-[11px] font-bold text-white bg-[#C87D3B] px-2.5 py-0.5 rounded-full">
                    2020.03 - 2026.02
                  </span>
                </div>
                <p className="text-[#6E655E] text-sm font-medium">
                  소프트웨어학과 학사
                </p>
              </div>
            </div>

            {/* 남강고등학교 */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-[#EAE2D7] shadow-[0_2px_10px_rgba(38,35,34,0.025)] hover:border-[#D9C4AA] transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-[#F3EDE4] text-[#8C8076] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#262322]">
                    남강고등학교
                  </h3>
                  <span className="text-[11px] font-bold text-[#73685F] bg-[#F3EDE4] px-2.5 py-0.5 rounded-full">
                    2016.03 - 2018.02
                  </span>
                </div>
                <p className="text-[#8C8076] text-sm">이과 (자연계열)</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 5. Certification 섹션 */}
      <Reveal>
        <section>
          <SectionHeading
            number="04"
            eyebrow="Credentials"
            title="Certification"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* 정보처리기사 */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-[#EAE2D7] shadow-[0_2px_10px_rgba(38,35,34,0.025)] hover:border-[#D9C4AA] transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-[#F5EFE6] text-[#9E5A22] flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#262322]">
                    정보처리기사
                  </h3>
                  <span className="text-[11px] font-bold text-white bg-[#C87D3B] px-2.5 py-0.5 rounded-full">
                    2025.09
                  </span>
                </div>
                <p className="text-[#6E655E] text-sm">한국산업인력공단</p>
              </div>
            </div>

            {/* 운전면허증 */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-[#EAE2D7] shadow-[0_2px_10px_rgba(38,35,34,0.025)] hover:border-[#D9C4AA] transition-colors">
              <div className="w-11 h-11 rounded-2xl bg-[#F3EDE4] text-[#8C8076] flex items-center justify-center shrink-0">
                <Car className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-base sm:text-lg font-bold text-[#262322]">
                    1종 보통 운전면허
                  </h3>
                  <span className="text-[11px] font-bold text-[#73685F] bg-[#F3EDE4] px-2.5 py-0.5 rounded-full">
                    2022.12
                  </span>
                  <span className="text-[11px] font-semibold text-[#8C8076] border border-[#E5DDD2] px-2 py-0.5 rounded-full">
                    Etc
                  </span>
                </div>
                <p className="text-[#8C8076] text-sm">서울특별시경찰청장</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
