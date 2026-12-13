
import Link from "next/link";
import HeroScene from "@/components/home/HeroScene";

const products = [
  {
    number: "01",
    icon: "📚",
    title: "eBooks & Learning Guides",
    description:
      "Practical digital guides for technology, business and personal growth.",
    href: "/products",
  },
  {
    number: "02",
    icon: "🎨",
    title: "Canva Templates",
    description:
      "Professional templates for social media, presentations and branding.",
    href: "/products",
  },
  {
    number: "03",
    icon: "📅",
    title: "Digital Planners",
    description:
      "Organise your goals, projects, learning and everyday work.",
    href: "/products",
  },
];

const courses = [
  {
    icon: "⌘",
    title: "Python Programming",
    description:
      "Learn Python from fundamentals to practical projects.",
    level: "BEGINNER TO ADVANCED",
  },
  {
    icon: "✦",
    title: "Artificial Intelligence",
    description:
      "Explore AI tools, prompt engineering and real-world applications.",
    level: "PRACTICAL LEARNING",
  },
  {
    icon: "▥",
    title: "Data Analytics",
    description:
      "Develop skills in Excel, SQL, Python and Power BI.",
    level: "CAREER DEVELOPMENT",
  },
  {
    icon: "⌨",
    title: "Full Stack Development",
    description:
      "Build modern web applications using frontend and backend technologies.",
    level: "PROJECT BASED",
  },
];

const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites and full-stack web applications.",
  },
  {
    number: "02",
    title: "AI & Automation",
    description:
      "Practical AI integrations and intelligent workflow solutions.",
  },
  {
    number: "03",
    title: "Digital Marketing",
    description:
      "Digital strategy, content creation and online brand growth.",
  },
  {
    number: "04",
    title: "Creative Design",
    description:
      "Visual identity, graphic design and creative digital content.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080E1C] text-white">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080E1C]/90 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <Link href="/" className="flex flex-col">
            <span className="text-lg font-black tracking-wide">
              MAYI'S <span className="text-cyan-400">CREATIVE HUB</span>
            </span>
            <span className="mt-0.5 text-[9px] tracking-[3px] text-slate-500">
              LEARN · CREATE · GROW
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm text-slate-300 lg:flex">
            <Link href="/" className="transition hover:text-cyan-300">
              Home
            </Link>
            <Link href="/products" className="transition hover:text-cyan-300">
              Digital Store
            </Link>
            <Link href="/courses" className="transition hover:text-cyan-300">
              Courses
            </Link>
            <Link href="/blog" className="transition hover:text-cyan-300">
              Blog
            </Link>
            <Link href="/services" className="transition hover:text-cyan-300">
              Services
            </Link>
            <Link href="/portfolio" className="transition hover:text-cyan-300">
              Portfolio
            </Link>
          </div>

          <Link
            href="/portfolio"
            className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400 hover:text-[#080E1C]"
          >
            Explore My Work ↗
          </Link>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative isolate border-b border-white/[0.06]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(23,70,209,0.20),transparent_45%),radial-gradient(ellipse_at_10%_80%,rgba(53,221,245,0.08),transparent_35%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-4 px-5 pb-12 pt-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-0 lg:pb-16 lg:pt-16">

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              <span className="text-[10px] font-bold tracking-[3px] text-cyan-300">
                YOUR DIGITAL CREATIVE SPACE
              </span>
            </div>

            <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-[68px]">
              Ideas become
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-[#A9BFFF] bg-clip-text text-transparent">
                possibilities.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Learn new skills, discover digital products, explore
              technology and bring your creative ideas to life.
              One space for learning, creating and growing.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-4 text-sm font-bold shadow-[0_10px_40px_rgba(23,70,209,0.3)] transition hover:-translate-y-1 hover:shadow-[0_12px_45px_rgba(23,70,209,0.5)]"
              >
                Explore Digital Store ↗
              </Link>

              <Link
                href="/courses"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                Discover Courses
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-slate-400">
              <span>✦ Digital Resources</span>
              <span>✦ Practical Learning</span>
              <span>✦ Creative Technology</span>
            </div>
          </div>

          {/* 3D HERO */}
          <div className="relative min-w-0 lg:-mr-12">
            <HeroScene />
          </div>
        </div>

        <div className="border-t border-white/[0.06]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-12 gap-y-4 px-5 py-5 text-[10px] font-bold tracking-[2px] text-slate-500 sm:justify-between">
            <span>TECHNOLOGY</span>
            <span>ARTIFICIAL INTELLIGENCE</span>
            <span>CREATIVE DESIGN</span>
            <span>DIGITAL LEARNING</span>
            <span>INNOVATION</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[4px] text-cyan-400">
              WELCOME TO MAYI'S CREATIVE HUB
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              A space to
              <span className="text-cyan-300"> learn, create</span>
              <br />
              and grow.
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-8 text-slate-400">
            Mayi's Creative Hub brings together digital resources,
            online learning, technology, programming and creative
            services. Whether you are a student, professional,
            entrepreneur or creator, discover new ways to develop
            your skills and turn your ideas into meaningful work.
          </p>
        </div>
      </section>

      {/* DIGITAL PRODUCTS */}
      <section className="border-y border-white/[0.06] bg-[#0B1426] px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-bold tracking-[4px] text-cyan-400">
                THE DIGITAL STORE
              </p>

              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                Tools for your next big idea.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Explore downloadable resources designed to make
                learning, working and creating easier.
              </p>
            </div>

            <Link
              href="/products"
              className="text-sm font-bold text-cyan-300 transition hover:text-white"
            >
              Explore All Products ↗
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <Link
                href={product.href}
                key={`product-${product.number}`}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#14294A] to-[#0D172A] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl transition group-hover:bg-cyan-400/20" />

                <div className="relative flex items-center justify-between">
                  <span className="text-5xl">{product.icon}</span>
                  <span className="text-xs tracking-widest text-slate-500">
                    {product.number}
                  </span>
                </div>

                <h3 className="relative mt-10 text-xl font-bold">
                  {product.title}
                </h3>

                <p className="relative mt-3 text-sm leading-7 text-slate-400">
                  {product.description}
                </p>

                <div className="relative mt-8 text-sm font-bold text-cyan-300">
                  Explore Collection →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ONLINE COURSES */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[4px] text-cyan-400">
              LEARN SOMETHING NEW
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Build skills for the future.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Practical courses to help you understand technology,
              develop your skills and create real-world projects.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course, index) => (
              <Link
                href="/courses"
                key={`course-${course.title}`}
                className="group rounded-2xl border border-white/10 bg-[#101B30] p-7 transition hover:-translate-y-1 hover:border-blue-400/50"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl text-cyan-300">
                    {course.icon}
                  </span>
                  <span className="text-xs text-slate-600">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-bold">
                  {course.title}
                </h3>

                <p className="mt-3 min-h-16 text-sm leading-6 text-slate-400">
                  {course.description}
                </p>

                <p className="mt-6 text-[9px] font-bold tracking-[2px] text-blue-300">
                  {course.level}
                </p>

                <div className="mt-5 text-sm font-bold text-cyan-300">
                  View Course →
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/courses"
              className="inline-flex rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold transition hover:bg-blue-500"
            >
              Explore All Courses ↗
            </Link>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="border-y border-white/[0.06] bg-[#0B1426] px-5 py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-gradient-to-r from-[#12284A] to-[#0D172A] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold tracking-[4px] text-cyan-400">
              KNOWLEDGE HUB
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Ideas that inspire action.
            </h2>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Discover articles, tutorials and practical guides
              covering AI, programming, digital skills, technology
              and creativity.
            </p>
          </div>

          <Link
            href="/blog"
            className="shrink-0 rounded-full border border-cyan-400/40 px-7 py-4 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-[#080E1C]"
          >
            Explore Latest Articles ↗
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-5 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-[10px] font-bold tracking-[4px] text-cyan-400">
              WHAT WE DO
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Technology meets creativity.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
              Digital solutions that help individuals and businesses
              build, communicate and grow.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={`service-${service.number}-${service.title}`}
                className="rounded-2xl border border-white/10 bg-[#101B30] p-7 transition hover:border-cyan-400/40"
              >
                <span className="text-sm font-bold tracking-widest text-cyan-400">
                  {service.number}
                </span>

                <h3 className="mt-7 text-lg font-bold">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="text-sm font-bold text-cyan-300 hover:text-white"
            >
              Discover Our Services →
            </Link>
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="px-5 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#102957] via-[#101B30] to-[#080E1C] p-8 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[10px] font-bold tracking-[4px] text-cyan-300">
                BEHIND THE CREATIVE HUB
              </p>

              <h2 className="mt-5 text-3xl font-extrabold sm:text-5xl">
                Meet the mind
                <br />
                behind the ideas.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">
                Explore my professional journey, technology projects,
                creative work and interactive virtual studio.
              </p>
            </div>

            <Link
              href="/portfolio"
              className="inline-flex w-fit items-center justify-center rounded-full bg-cyan-400 px-8 py-4 text-sm font-extrabold text-[#081323] transition hover:-translate-y-1 hover:bg-white"
            >
              Enter 3D Portfolio ↗
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050A14] px-5 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="text-lg font-black">
              MAYI'S <span className="text-cyan-400">CREATIVE HUB</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              A digital space to learn, create, explore technology
              and turn ideas into possibilities.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold">Explore</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500">
              <Link href="/products" className="hover:text-cyan-300">
                Digital Store
              </Link>
              <Link href="/courses" className="hover:text-cyan-300">
                Online Courses
              </Link>
              <Link href="/blog" className="hover:text-cyan-300">
                Blog
              </Link>
              <Link href="/services" className="hover:text-cyan-300">
                Services
              </Link>
              <Link href="/portfolio" className="hover:text-cyan-300">
                Portfolio
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold">Our Philosophy</h3>

            <p className="mt-5 text-sm leading-8 text-slate-500">
              Learn something new.
              <br />
              Create something meaningful.
              <br />
              Grow every day.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-7 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Mayi's Creative Hub. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
