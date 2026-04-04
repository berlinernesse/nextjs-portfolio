import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <section className="flex min-h-[78vh] flex-col justify-between gap-10">
      <div className="grid grid-cols-1 items-center gap-10 pt-6 md:grid-cols-[1.2fr_0.8fr] md:pt-10">
        <div className="space-y-6">
          <p className="font-accent text-sm uppercase tracking-[0.25em] text-white/60">
            Software Engineering Student
          </p>

          <div className="space-y-4">
            <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] text-white md:text-7xl">
              Hello! You can call me <span className="text-[#FF958C]">NES</span>
            </h1>

            <p className="max-w-xl text-base leading-8 text-white/75 md:text-lg">
              I build clean, practical, and user-friendly applications while
              growing my skills in frontend and full-stack development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-[#FF958C] px-6 py-3 font-semibold text-[#2d0c36] transition hover:scale-[1.03]"
            >
              View Projects
            </Link>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-[#EE85B5]/15 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-white/5 p-2 backdrop-blur-md">
              <Image
                src="/img/cutie_nessie2.png"
                alt="Illustrated portrait of NES"
                width={350}
                height={460}
                className="rounded-[1.8rem] object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            Featured Work
          </h2>

          <LinkLike />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <ProjectCard
            title="K-Pop Cruise Booking"
            description="A themed booking application with a polished UI and structured forms."
            tag="Spring Boot"
          />
          <ProjectCard
            title="Password Generator"
            description="A simple utility app focused on clean interaction and practical use."
            tag="JavaScript"
          />
          <ProjectCard
            title="My Portfolio"
            description="Created this Portfolio with NextJS"
            tag="NextJS"
          />
        </div>
      </div>
    </section>
  );
}

function LinkLike() {
  return (
    <Link
      href="/projects"
      className="flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      All Projects
      <ArrowRight size={16} />
    </Link>
  );
}