import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OpenContactButton from '@/components/OpenContactButton';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import { STUDIO_DISCIPLINES } from '@/lib/projectsCatalog';

export const metadata = {
  title: 'Projects | NEOPAD STUDIO',
  description:
    'Explore selected websites, mobile and web applications, UX/UI product design systems, and brand identity projects crafted by NEOPAD STUDIO.',
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-white text-[#161513]">
      <Navbar activePage="projects" />

      {/* Split Editorial Hero */}
      <section className="relative overflow-hidden bg-[#11100d] text-white" aria-labelledby="projects-hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="page-width relative z-10 py-14 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#d4af37] uppercase">
                Selected Works · Websites, Apps &amp; UX/UI Design
              </p>
              <h1
                id="projects-hero-title"
                className="mt-4 max-w-xl text-4xl leading-[1.06] font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]"
              >
                Digital craft built to <em className="text-[#d4af37]">move people forward.</em>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#d6d1c6]">
                A curated showcase of client websites, custom mobile and web applications, UX/UI product systems, and visual brand work engineered by NEOPAD STUDIO.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/consultation"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#d4af37] px-6 py-3 text-xs font-bold whitespace-nowrap text-[#11100d] transition-colors hover:bg-white"
                >
                  Start a project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 px-5 py-3 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
                >
                  Explore capabilities
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/15 bg-[#1b1915] sm:min-h-[360px] lg:h-full">
              <Image
                src="/images/projects/neopad_projects_hero_1795784917879.jpg"
                alt="NEOPAD STUDIO digital product design and web development showcase"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Discipline Strip Below Hero */}
      <section className="border-b border-[#eae4d5] bg-[#f8f5ec]" aria-label="Studio project disciplines">
        <div className="page-width grid grid-cols-1 divide-y divide-[#e6dec9] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {STUDIO_DISCIPLINES.map((discipline) => (
            <div key={discipline.code} className="py-6 sm:px-5 lg:py-7 first:lg:pl-0 last:lg:pr-0">
              <p className="text-[11px] font-bold tracking-[0.14em] text-[#8c6c18] uppercase tabular-nums">
                {discipline.code}
              </p>
              <h2 className="mt-1.5 text-base font-semibold tracking-tight text-[#161513]">
                {discipline.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#686257]">{discipline.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Projects Filter & Bento Showcase */}
      <ProjectsShowcase />

      {/* Final Studio Call to Action */}
      <section className="final-cta">
        <div className="cta-orb" aria-hidden="true" />
        <div className="page-width final-cta-inner">
          <p className="eyebrow eyebrow-light">READY FOR YOUR BUILD</p>
          <h2>
            Have a website, app, or product <em>in mind?</em>
          </h2>
          <p>
            Share what you are building and our team will help shape a clear scope, interface direction, and launch timeline.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link className="button button-lime" href="/consultation">
              Book a consultation <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <OpenContactButton className="button button-outline">
              Talk to our team <ArrowRight size={15} aria-hidden="true" />
            </OpenContactButton>
          </div>
        </div>
        <span className="cta-decoration" aria-hidden="true">✳</span>
      </section>

      <Footer />
    </main>
  );
}
