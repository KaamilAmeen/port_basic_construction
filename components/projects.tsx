import Image from "next/image";
import { Info, MapPin } from "@phosphor-icons/react/dist/ssr";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { projects } from "@/lib/site";

const keepLastWordsTogether = (text: string) =>
  text.replace(/ (\S+)$/, "\u00A0$1");

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-sand py-20 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow>Selected concepts</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="projects-heading"
                className="mt-6 max-w-xl type-heading-3"
              >
                Concept projects, imagined in detail.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="md:col-span-5">
            <p className="max-w-sm type-body-3 text-charcoal/65 md:ml-auto md:text-right">
              Each study explores how planning, materials and light can come
              together in a finished space.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:mt-16 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.05}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory-deep">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center rounded-full bg-ivory/90 px-3 py-1 type-caption-3 text-charcoal/70 backdrop-blur-sm">
                    Portfolio demonstration
                  </span>
                </div>

                <div className="flex flex-1 flex-col pt-6">
                  <p className="type-caption-3 uppercase tracking-wider text-charcoal/40">
                    {project.number} / {project.category}
                  </p>
                  <h3 className="mt-2 type-heading-5">
                    {keepLastWordsTogether(project.name)}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-2 type-caption-1 text-charcoal/55">
                    <MapPin aria-hidden="true" size={16} weight="regular" />
                    {project.location}
                  </p>
                  <p className="mt-4 type-body-6 text-charcoal/65">
                    {project.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 flex max-w-3xl items-start gap-3 rounded-lg border border-charcoal/10 bg-ivory/60 p-4 md:mt-16">
            <Info
              aria-hidden="true"
              size={18}
              weight="regular"
              className="mt-0.5 shrink-0 text-charcoal/50"
            />
            <p className="type-caption-2 text-charcoal/60">
              The projects above are fictional concept studies created for this
              portfolio demonstration. Project names, locations and details are
              invented, and all photographs are illustrative.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
