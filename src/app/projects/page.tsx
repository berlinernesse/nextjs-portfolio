import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="font-accent text-sm uppercase tracking-[0.3em] text-white/60">
          Projects
        </p>
        <h1 className="text-4xl font-bold text-white md:text-5xl">My Work</h1>
        <p className="max-w-2xl text-lg leading-8 text-white/75">
          Here are some of the projects I’ve built and explored while growing my
          skills in software and web development.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <ProjectCard
          title="K-Pop Cruise Booking"
          description="A themed booking application built with Spring Boot and Thymeleaf, focused on polished UI and structured form handling."
          tag="Spring Boot"
        />

        <ProjectCard
          title="Password Generator"
          description="A practical utility app for generating secure passwords with a clean and simple user experience."
          tag="JavaScript"
        />

        <ProjectCard
          title="My Portfolio"
          description="Created this Portfolio with NextJS"
          tag="NextJS"
        />
      </div>
    </section>
  );
}