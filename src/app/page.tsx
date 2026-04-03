import Image from "next/image";

export default function HomePage() {
  return (
    <section className="grid min-h-[70vh] grid-cols-1 items-center gap-12 md:grid-cols-2">
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="max-w-xl text-4xl font-bold text-white leading-tight md:text-6xl">
            Hello! You can call me <span className="text-[#FF958C]">NES</span>
          </h1>

          <p className="max-w-xl text-lg leading-8 text-white/80 md:text-xl">
            I’m a Software Engineering student building clean, practical, and
            user-friendly applications.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="rounded-full bg-[#FF958C] px-6 py-3 font-semibold text-[#441151] transition hover:scale-105">
            View Projects
          </button>
        </div>
      </div>

      <div className="flex justify-center md:justify-end">
        <div className="relative">
          <div className="absolute -inset-4 rounded-[3rem] bg-[#EE85B5]/20 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.28)] backdrop-blur-md">
            <Image
              src="/img/cutie_nessie2.png"
              alt="Illustrated portrait of NES"
              width={340}
              height={460}
              className="rounded-[2rem] object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}