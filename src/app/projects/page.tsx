export default function ProjectsPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-white/60">
          Projects
        </p>
        <h1 className="text-4xl font-bold md:text-5xl">My Work</h1>
        <p className="max-w-2xl text-lg leading-8 text-white/75">
          Here are some of the projects I’ve built and explored while growing my
          skills in software and web development.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-[2rem] border border-white/15 bg-white/8 p-6 backdrop-blur-md">
          <h2 className="text-2xl font-semibold">Project One</h2>
          <p className="mt-3 text-white/75">
            Short description of what this project does and what tools you used.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/15 bg-white/8 p-6 backdrop-blur-md">
          <h2 className="text-2xl font-semibold">Project Two</h2>
          <p className="mt-3 text-white/75">
            Short description of what this project does and what tools you used.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/15 bg-white/8 p-6 backdrop-blur-md">
          <h2 className="text-2xl font-semibold">Project Three</h2>
          <p className="mt-3 text-white/75">
            Short description of what this project does and what tools you used.
          </p>
        </div>
      </div>
    </section>
  );
}