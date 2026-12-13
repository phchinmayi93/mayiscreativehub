import Link from "next/link";
import {
  Palette,
  BookOpen,
  Monitor,
  Code,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "Digital Products",
    description:
      "Explore editable Canva templates, digital planners, eBooks and creative resources.",
    icon: Palette,
    href: "/products",
  },
  {
    title: "Web Development",
    description:
      "Professional, responsive websites for businesses, creators and organizations.",
    icon: Code,
    href: "/",
  },
  {
    title: "Digital Marketing",
    description:
      "Creative social media strategies, content planning and digital brand development.",
    icon: Monitor,
    href: "/",
  },
  {
    title: "Online Learning",
    description:
      "Learn programming, technology and creative digital skills through structured courses.",
    icon: GraduationCap,
    href: "/courses",
  },
  {
    title: "eBooks and Learning Resources",
    description:
      "Practical educational resources designed to support continuous learning.",
    icon: BookOpen,
    href: "/products",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#080E1C] px-6 py-20 text-white">
      <section className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#35DDF5]">
            What We Offer
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
            Creative Solutions for a
            <span className="text-[#3975FF]"> Digital World.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Discover digital products, technology services, creative
            solutions and learning opportunities at Mayi's Creative Hub.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-[#171B2B] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#3975FF]"
              >
                <div className="flex size-14 items-center justify-center rounded-xl bg-[#1746D1]/20 text-[#35DDF5]">
                  <Icon size={28} />
                </div>

                <h2 className="mt-7 text-xl font-semibold">
                  {service.title}
                </h2>

                <p className="mt-4 min-h-20 leading-7 text-gray-400">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-6 inline-flex items-center gap-2 font-medium text-[#35DDF5] transition group-hover:gap-3"
                >
                  Explore More
                  <ArrowRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
