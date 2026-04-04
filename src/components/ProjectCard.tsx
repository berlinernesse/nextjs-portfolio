import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  tag: string;
};

export default function ProjectCard({
  title,
  description,
  tag,
}: ProjectCardProps) {
  return (
    <Link
      href="/projects"
      className="block rounded-[1.75rem] border border-white/12 bg-white/5 p-5 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/[0.07]"
    >
      <p className="font-accent text-xs uppercase tracking-[0.2em] text-white/55">
        {tag}
      </p>

      <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
        {description}
      </p>
    </Link>
  );
}