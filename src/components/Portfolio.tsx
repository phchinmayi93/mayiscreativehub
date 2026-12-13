"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  X,
  MessageCircle,
  Send,
  Home,
  BriefcaseBusiness,
  Code2,
  Palette,
  Megaphone,
  GraduationCap,
  Mail,
  Linkedin,
  Download,
  RotateCcw,
  Sparkles,
  ExternalLink,
  UserCheck,
} from "lucide-react";
import { experience, projects } from "@/data/portfolio";

const StudioScene = dynamic(() => import("@/components/StudioScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#070e1e] text-sm tracking-[0.14em] text-[#a9bfff]">
      Building your creative studio…
    </div>
  ),
});

type Area = "projects" | "creative" | "marketing" | "experience" | "education" | "contact";

const areas: { id: Area; label: string; hint: string; icon: any }[] = [
  { id: "projects", label: "Developer workstation", hint: "Websites & code", icon: Code2 },
  { id: "creative", label: "Creative wall", hint: "Design & photography", icon: Palette },
  { id: "marketing", label: "Marketing station", hint: "Campaigns & automation", icon: Megaphone },
  { id: "experience", label: "Experience bookshelf", hint: "Career journey", icon: BriefcaseBusiness },
  { id: "education", label: "Learning corner", hint: "Education & training", icon: GraduationCap },
  { id: "contact", label: "Contact desk", hint: "Let's connect", icon: Mail },
];

const answers: [string, string, Area?][] = [
  [
    "Tell me about Chinmayi",
    "Chinmayi is a technology and creative professional working across full-stack web development, digital marketing, design, technical training and team leadership.",
  ],
  [
    "What are her technical skills?",
    "Her development toolkit includes HTML, CSS, JavaScript, React, Next.js, Node.js, Express.js and MongoDB. She also works with Canva, Photoshop, Illustrator, AI tools and workflow automation.",
    "projects",
  ],
  [
    "Show me her websites",
    "Visit the developer workstation to explore three editable full-stack project entries. Live URLs can be added when the final links are available.",
    "projects",
  ],
  [
    "Tell me about her marketing experience",
    "Chinmayi has worked in digital marketing at Medpick and Tuneup, and currently handles digital initiatives, content planning, product photography and competitor website research at Karle Group.",
    "marketing",
  ],
  [
    "Does she have leadership experience?",
    "At Karle Group, Chinmayi leads and coordinates a team of six members and manages delivery across web, creative and marketing workstreams.",
    "experience",
  ],
  [
    "How can I contact her?",
    "You can reach Chinmayi by email, phone, LinkedIn or WhatsApp from the contact desk.",
    "contact",
  ],
];

export default function Portfolio() {
  const [area, setArea] = useState<Area | null>(null);
  const [zoomTarget, setZoomTarget] = useState<Area | "avatar" | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ from: "avatar" | "visitor"; text: string }[]>([
    {
      from: "avatar",
      text: "Hello! Welcome to my creative studio. I'm Chinmayi. Explore my work, skills and professional journey — or ask me anything.",
    },
  ]);

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = areas.find((a) => a.id === area);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  const handleSelectArea = (nextArea: Area, immediate = false) => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setZoomTarget(nextArea);

    if (immediate) {
      setArea(nextArea);
      return;
    }

    openTimerRef.current = setTimeout(() => {
      setArea(nextArea);
    }, 350);
  };

  const handleResetView = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setArea(null);
    setZoomTarget(null);
  };

  const handleFocusAvatar = () => {
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
    setArea(null);
    setZoomTarget((prev) => (prev === "avatar" ? null : "avatar"));
  };

  const handleOpenChat = () => {
    setChatOpen(true);
    if (!area) setZoomTarget("avatar");
  };

  const send = (value = question) => {
    const q = value.trim();
    if (!q) return;

    const found =
      answers.find((a) => a[0].toLowerCase() === q.toLowerCase()) ||
      answers.find((a) =>
        q.toLowerCase().includes(a[0].toLowerCase().split(" ").slice(0, 3).join(" "))
      );

    setMessages((m) => [
      ...m,
      { from: "visitor", text: q },
      {
        from: "avatar",
        text:
          found?.[1] ||
          "I can help with Chinmayi's experience, skills, projects, training or contact details. Try one of the suggested questions.",
      },
    ]);

    if (found?.[2]) handleSelectArea(found[2], false);
    setQuestion("");
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#050b18] text-[#f5f7ff] selection:bg-[#3975ff]/40 selection:text-white">
      {/* Top Bar */}
      <header className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 pt-5 pb-3 sm:px-8">
        <a
          href="#studio"
          className="inline-flex items-baseline gap-1.5 text-lg font-bold tracking-[0.14em] text-white no-underline"
        >
          CPH<span className="text-[#4c86ff]">.</span>
          <small className="ml-1 text-[10px] font-medium tracking-[0.22em] text-[#9cb4e6] uppercase">
            CREATIVE STUDIO
          </small>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-[#78a6ff]/15 bg-[#0a152e]/80 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.2em] text-[#a6beee] uppercase md:flex">
          <i className="h-1.5 w-1.5 rounded-full bg-[#4c86ff] not-italic" />
          INTERACTIVE PORTFOLIO
          <span className="text-[#5a78b5]">•</span>
          BENGALURU, INDIA
        </div>

        <a
          href="/resume/CHINMAYI-PH-Resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-full border border-[#78a6ff]/30 bg-[#11234a]/80 px-4 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#dce8ff] uppercase no-underline transition hover:border-[#78a6ff]/65 hover:bg-[#193570]"
        >
          RESUME <Download size={14} />
        </a>
      </header>

      {/* Hero Title */}
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-2 pb-4 sm:px-8">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#8db3ff] uppercase">
          <Sparkles size={13} /> A DIGITAL SPACE TO EXPLORE
        </span>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-4xl">
          A little <em className="font-serif font-normal italic text-[#8db3ff]">world of creativity.</em>
        </h1>
        <p className="mt-1 text-sm text-[#9cb2dc]">
          Step inside my digital studio. Explore my work, ideas and journey.
        </p>
      </div>

      {/* 3D Studio Stage */}
      <section
        id="studio"
        className="relative mx-auto h-[540px] w-[min(1320px,calc(100%-32px))] overflow-hidden rounded-3xl border border-[#78a6ff]/20 bg-[#070e1e] shadow-[0_24px_80px_rgba(2,8,24,0.75)] sm:h-[600px] sm:w-[min(1320px,calc(100%-64px))]"
      >
        <StudioScene
          onSelect={(selected) => handleSelectArea(selected, false)}
          active={zoomTarget}
        />

        {/* Subtle edge vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(5,10,24,0.55)_100%)]" />

        {/* Virtual Guide Pill */}
        <div className="pointer-events-none absolute top-4 left-1/2 z-10 flex w-max max-w-[calc(100%-240px)] -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-[#80a5ff]/25 bg-[#071128]/75 py-2 pr-5 pl-7 text-center backdrop-blur-md">
          <span className="absolute top-1/2 left-3 h-2 w-2 -translate-y-1/2 rounded-full bg-[#4cffb0] shadow-[0_0_8px_#4cffb0]" />
          <strong className="text-[11px] font-semibold tracking-[0.2em] text-[#f5f7ff]">
            CHINMAYI P H
          </strong>
          <small className="text-[8px] font-medium tracking-[0.18em] text-[#a9bfff] uppercase">
            YOUR VIRTUAL GUIDE
          </small>
        </div>

        {/* Top-Left Stage Controls */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={handleResetView}
            title="Overview"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#78a6ff]/25 bg-[#08132b]/80 px-3 py-2 text-xs font-medium text-[#dce8ff] backdrop-blur-md transition hover:border-[#78a6ff]/60 hover:bg-[#122757]"
          >
            <Home size={15} />
            <span className="hidden sm:inline">Overview</span>
          </button>

          <button
            type="button"
            onClick={handleFocusAvatar}
            title="Highlight Chinmayi"
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium backdrop-blur-md transition ${
              zoomTarget === "avatar"
                ? "border-[#78a6ff]/70 bg-[#1746d1]/45 text-white"
                : "border-[#78a6ff]/25 bg-[#08132b]/80 text-[#dce8ff] hover:border-[#78a6ff]/60 hover:bg-[#122757]"
            }`}
          >
            <UserCheck size={15} />
            <span className="hidden sm:inline">Meet Chinmayi</span>
          </button>

          <button
            type="button"
            onClick={handleResetView}
            title="Reset view"
            aria-label="Reset view"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#78a6ff]/25 bg-[#08132b]/80 p-2 text-[#dce8ff] backdrop-blur-md transition hover:border-[#78a6ff]/60 hover:bg-[#122757]"
          >
            <RotateCcw size={15} />
          </button>
        </div>

        {/* Bottom Center Hint (Clear of Bottom-Left Chat Button) */}
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-[#78a6ff]/15 bg-[#071128]/70 px-4 py-1.5 text-[10px] font-medium tracking-[0.18em] text-[#a9bfff] whitespace-nowrap uppercase backdrop-blur-md lg:flex">
          <span className="text-[#5e90ff]">↖</span>
          CLICK ANY STATION OR EXPLORE BELOW
        </div>

        {/* Bottom-Left Chat Assistant / Reopen Button */}
        {chatOpen ? (
          <aside className="absolute bottom-4 left-4 z-20 flex max-h-[430px] w-[min(360px,calc(100%-32px))] flex-col overflow-hidden rounded-2xl border border-[#78a6ff]/30 bg-[#081228]/95 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 border-b border-[#78a6ff]/15 bg-[#0d1c3d]/90 px-4 py-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#3975ff] text-sm font-bold text-white">
                C
              </div>
              <div className="min-w-0 flex-1">
                <strong className="block truncate text-sm font-semibold text-white">
                  Chat with Chinmayi
                </strong>
                <small className="flex items-center gap-1.5 text-[11px] text-[#9cb4e6]">
                  <i className="h-1.5 w-1.5 rounded-full bg-[#4cffb0] not-italic" />
                  Portfolio assistant · Offline Q&amp;A
                </small>
              </div>
              <button
                type="button"
                onClick={() => {
                  setChatOpen(false);
                  if (zoomTarget === "avatar") setZoomTarget(null);
                }}
                aria-label="Close chat"
                className="cursor-pointer rounded-lg p-1.5 text-[#a9bfff] transition hover:bg-white/10 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-3.5 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.from === "avatar"
                      ? "self-start border border-[#78a6ff]/20 bg-[#102247] text-[#eef3ff]"
                      : "self-end bg-[#3975ff] text-white"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[#78a6ff]/10 px-3.5 py-2">
              {answers.slice(0, 4).map((a) => (
                <button
                  key={a[0]}
                  type="button"
                  onClick={() => send(a[0])}
                  className="cursor-pointer rounded-full border border-[#78a6ff]/20 bg-[#0d1c3d] px-2.5 py-1 text-[10px] text-[#b9ccff] transition hover:border-[#78a6ff]/55 hover:text-white"
                >
                  {a[0]}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-center gap-2 border-t border-[#78a6ff]/15 bg-[#060d1e] p-2.5"
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about my work…"
                className="flex-1 rounded-xl border border-[#78a6ff]/20 bg-[#0d1b38] px-3 py-2 text-xs text-white placeholder-[#7d95c7] outline-none focus:border-[#5b8eff]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-xl bg-[#3975ff] text-white transition hover:bg-[#4e85ff]"
              >
                <Send size={15} />
              </button>
            </form>
          </aside>
        ) : (
          <button
            type="button"
            onClick={handleOpenChat}
            className="absolute bottom-4 left-4 z-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#78a6ff]/40 bg-[#1746d1] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-lg transition hover:bg-[#2255eb]"
          >
            <MessageCircle size={16} /> CHAT WITH CHINMAYI
          </button>
        )}

        {/* Detail Modal */}
        {area && (
          <div
            onClick={handleResetView}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/75 p-4 backdrop-blur-sm"
          >
            <section
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[86vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#78a6ff]/25 bg-[#081228] p-6 text-[#f5f7ff] shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Close panel"
                className="absolute top-5 right-5 grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#78a6ff]/20 bg-[#0e1d3d] text-[#c5d6ff] transition hover:border-[#78a6ff]/50 hover:text-white"
              >
                <X size={18} />
              </button>

              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8db3ff] uppercase">
                STUDIO EXPLORATION /{" "}
                {String(areas.findIndex((a) => a.id === area) + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-1 text-2xl font-semibold text-white">{active?.label}</h2>

              {area === "projects" && (
                <>
                  <p className="mt-2 text-sm text-[#9cb2dc]">
                    Selected full-stack website work. Add your final project names, screenshots and
                    URLs in <code className="rounded bg-[#102247] px-1.5 py-0.5 text-xs text-[#b9ccff]">src/data/portfolio.ts</code>.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects.map((p, i) => (
                      <article
                        key={p.title}
                        className="flex flex-col justify-between rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 p-4"
                      >
                        <div>
                          <span className="text-[10px] tracking-[0.2em] text-[#7ea3eb] uppercase">
                            PROJECT 0{i + 1}
                          </span>
                          <h3 className="mt-1 text-base font-semibold text-white">{p.title}</h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#a8bce4]">
                            {p.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {p.stack.map((s) => (
                              <i
                                key={s}
                                className="rounded-md border border-[#78a6ff]/20 bg-[#152b59] px-2 py-0.5 text-[11px] text-[#c8d8ff] not-italic"
                              >
                                {s}
                              </i>
                            ))}
                          </div>
                        </div>
                        <div className="mt-4 flex items-center gap-4 border-t border-[#78a6ff]/10 pt-3 text-xs">
                          {p.live ? (
                            <a
                              href={p.live}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#8db3ff] hover:text-white"
                            >
                              Live website <ExternalLink size={13} />
                            </a>
                          ) : (
                            <small className="text-[#7c94c4]">Live URL pending</small>
                          )}
                          {p.github && (
                            <a
                              href={p.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-[#8db3ff] hover:text-white"
                            >
                              GitHub <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {area === "creative" && (
                <>
                  <p className="mt-2 text-sm text-[#9cb2dc]">
                    A collection of creative disciplines. Add your original images under{" "}
                    <code className="rounded bg-[#102247] px-1.5 py-0.5 text-xs text-[#b9ccff]">public/images/creative/</code> and connect them in the portfolio data.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                    {[
                      "Canva Designs",
                      "Social Media Posts",
                      "Photoshop Designs",
                      "Illustrator Designs",
                      "Packaging Designs",
                      "Product Photography",
                      "Video Editing",
                      "Branding Projects",
                    ].map((s, i) => (
                      <article
                        key={s}
                        className="flex flex-col gap-1.5 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 p-4"
                      >
                        <span className="text-[10px] tracking-[0.18em] text-[#7ea3eb]">0{i + 1}</span>
                        <Palette size={18} className="text-[#8db3ff]" />
                        <strong className="text-sm font-semibold text-white">{s}</strong>
                        <small className="text-xs text-[#95addb]">Artwork gallery placeholder</small>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {area === "marketing" && (
                <>
                  <p className="mt-2 text-sm text-[#9cb2dc]">
                    Digital promotion, brand visibility and creative execution.
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {[
                      "SEO & website content",
                      "Social media marketing",
                      "Content strategy & calendars",
                      "Lead generation",
                      "Campaign planning",
                      "Competitor website research",
                      "AI-powered content",
                      "Workflow automation",
                      "Product photoshoots",
                    ].map((t) => (
                      <div
                        key={t}
                        className="flex items-center gap-2.5 rounded-xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-3.5 py-3 text-xs font-medium text-[#e4ecff]"
                      >
                        <Megaphone size={16} className="shrink-0 text-[#8db3ff]" />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {area === "experience" && (
                <div className="mt-5 flex flex-col gap-4">
                  {experience.map((job, i) => (
                    <article
                      key={job.company}
                      className="rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 p-4"
                    >
                      <span className="text-[10px] tracking-[0.18em] text-[#7ea3eb] uppercase">
                        0{i + 1} / {job.period}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-white">{job.company}</h3>
                      <b className="block text-xs font-medium text-[#8db3ff]">{job.role}</b>
                      <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#b5c7eb]">
                        {job.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              )}

              {area === "education" && (
                <>
                  <div className="mt-5 flex items-start gap-4 rounded-2xl border border-[#78a6ff]/25 bg-[#102247]/80 p-4">
                    <GraduationCap size={24} className="mt-0.5 shrink-0 text-[#8db3ff]" />
                    <div>
                      <small className="text-[10px] tracking-[0.2em] text-[#7ea3eb] uppercase">
                        EDUCATION
                      </small>
                      <h3 className="mt-0.5 text-base font-semibold text-white">
                        Master of Computer Applications
                      </h3>
                      <p className="text-xs text-[#a8bce4]">
                        Siddaganga Institute of Technology, Tumkur
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {["Full Stack Web Development", "Digital Marketing", "Data Analytics"].map(
                      (t) => (
                        <div
                          key={t}
                          className="flex flex-col gap-1 rounded-xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 p-3.5 text-xs"
                        >
                          <div className="flex items-center gap-2 font-semibold text-white">
                            <Code2 size={15} className="text-[#8db3ff]" />
                            <span>{t}</span>
                          </div>
                          <small className="text-[11px] text-[#95addb]">
                            Student training &amp; practical guidance
                          </small>
                        </div>
                      )
                    )}
                  </div>
                </>
              )}

              {area === "contact" && (
                <>
                  <p className="mt-2 text-sm text-[#9cb2dc]">
                    Have a project, opportunity or creative collaboration in mind? Let's connect.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5">
                    <a
                      href="mailto:phchinmayi93@gmail.com"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-4 py-3 text-xs text-white no-underline transition hover:border-[#78a6ff]/50 hover:bg-[#142954]"
                    >
                      <div className="flex items-center gap-3">
                        <Mail size={17} className="text-[#8db3ff]" />
                        <span>
                          <small className="block text-[10px] tracking-[0.16em] text-[#7ea3eb]">
                            EMAIL
                          </small>
                          phchinmayi93@gmail.com
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-[#8db3ff]" />
                    </a>

                    <a
                      href="tel:+918904788377"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-4 py-3 text-xs text-white no-underline transition hover:border-[#78a6ff]/50 hover:bg-[#142954]"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle size={17} className="text-[#8db3ff]" />
                        <span>
                          <small className="block text-[10px] tracking-[0.16em] text-[#7ea3eb]">
                            PHONE
                          </small>
                          +91 8904788377
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-[#8db3ff]" />
                    </a>

                    <a
                      href="https://www.linkedin.com/in/chinmayi-p-hiremath-184307169/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-4 py-3 text-xs text-white no-underline transition hover:border-[#78a6ff]/50 hover:bg-[#142954]"
                    >
                      <div className="flex items-center gap-3">
                        <Linkedin size={17} className="text-[#8db3ff]" />
                        <span>
                          <small className="block text-[10px] tracking-[0.16em] text-[#7ea3eb]">
                            LINKEDIN
                          </small>
                          Connect professionally
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-[#8db3ff]" />
                    </a>

                    <a
                      href="https://wa.me/918904788377"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-4 py-3 text-xs text-white no-underline transition hover:border-[#78a6ff]/50 hover:bg-[#142954]"
                    >
                      <div className="flex items-center gap-3">
                        <MessageCircle size={17} className="text-[#8db3ff]" />
                        <span>
                          <small className="block text-[10px] tracking-[0.16em] text-[#7ea3eb]">
                            WHATSAPP
                          </small>
                          Start a conversation
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-[#8db3ff]" />
                    </a>

                    <a
                      href="/resume/CHINMAYI-PH-Resume.pdf"
                      download
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#78a6ff]/15 bg-[#0d1b38]/80 px-4 py-3 text-xs text-white no-underline transition hover:border-[#78a6ff]/50 hover:bg-[#142954]"
                    >
                      <div className="flex items-center gap-3">
                        <Download size={17} className="text-[#8db3ff]" />
                        <span>
                          <small className="block text-[10px] tracking-[0.16em] text-[#7ea3eb]">
                            DOWNLOAD
                          </small>
                          Resume PDF
                        </span>
                      </div>
                      <ArrowUpRight size={16} className="text-[#8db3ff]" />
                    </a>
                  </div>
                </>
              )}
            </section>
          </div>
        )}
      </section>

      {/* Separate "Explore the Studio" Section Below the Home Screen */}
      <section
        aria-label="Explore the studio"
        className="mx-auto mt-7 mb-3 w-[min(1320px,calc(100%-32px))] rounded-[22px] border border-[#78a6ff]/20 bg-[#081126]/80 p-6 backdrop-blur-md sm:w-[min(1320px,calc(100%-64px))] sm:px-[26px] sm:py-6"
      >
        <div className="mb-[18px] flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#8fb4ff] uppercase">
            EXPLORE THE STUDIO
          </span>
          <p className="m-0 text-[13px] text-[#9db2dc]">
            Select any station below to open projects, creative work, experience, or contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a, idx) => {
            const Icon = a.icon;
            const isSelected = area === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => handleSelectArea(a.id, true)}
                className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-[15px] text-left text-[#f4f7ff] transition duration-200 hover:-translate-y-0.5 ${
                  isSelected
                    ? "border-[#78a6ff]/60 bg-[#173472]/70"
                    : "border-[#78a6ff]/15 bg-[#0d1a38]/65 hover:border-[#78a6ff]/55 hover:bg-[#173472]/70"
                }`}
              >
                <div className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-xl border border-[#78a6ff]/25 bg-[#3975ff]/20 text-[#8bb4ff]">
                  <Icon size={18} />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <small className="text-[10px] tracking-[0.18em] text-[#7ea3eb] uppercase">
                    0{idx + 1}
                  </small>
                  <strong className="truncate text-[14px] font-semibold text-[#f5f8ff]">
                    {a.label}
                  </strong>
                  <span className="truncate text-[12px] text-[#9cb2dd]">{a.hint}</span>
                </div>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[#7ea3eb] transition-colors group-hover:text-[#cfe0ff]"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 px-5 pt-6 pb-8 text-[11px] tracking-[0.16em] text-[#8ea5d4] uppercase sm:px-8">
        <span>CHINMAYI P H © 2026</span>
        <span>
          TECHNOLOGY <b className="mx-1 text-[#4c86ff]">×</b> CREATIVITY{" "}
          <b className="mx-1 text-[#4c86ff]">×</b> LEADERSHIP
        </span>
        <a
          href="mailto:phchinmayi93@gmail.com"
          className="inline-flex items-center gap-1 font-semibold text-[#b9ccff] no-underline transition hover:text-white"
        >
          LET'S CONNECT <ArrowUpRight size={13} />
        </a>
      </footer>
    </main>
  );
}