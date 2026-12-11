import { PROJECTS } from '@/constants/portfolio'
import SectionTitle from '@/components/ui/SectionTitle'
import { ExternalLink } from 'lucide-react'

const ProjectsSection = () => {
  return (
    <section id="projects" className="flex-col-center m:px-5 m:py-20 w-full bg-(--color-n50) px-8 py-28">
      <div className="flex-col-start-start m:gap-10 max-w-content w-full gap-16">
        <SectionTitle label="Projects" />

        <div className="flex-col-start-start w-full gap-8">
          {PROJECTS.map((project) => (
            <article key={project.title} className="group flex-col-start-start m:p-5 border-n200 w-full gap-5 rounded-2xl border bg-white p-8 transition-shadow hover:shadow-lg">
              {/* Header */}
              <div className="flex w-full flex-col items-start gap-4 md:flex-row md:flex-wrap md:justify-between">
                <div className="flex-col-start-start gap-1">
                  <h3 className="text-t24 m:text-[20px] text-n900">{project.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                    <span className="text-b14p text-n600">{project.period}</span>
                    <span className="text-b14p text-p800">{project.role}</span>
                  </div>
                </div>

                {project.links && (
                  <div className="flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-row-center text-b14 border-n200 text-n600 hover:border-p500 hover:text-p500 gap-1.5 rounded-lg border px-3 py-1.5 transition-colors"
                      >
                        <ExternalLink size={14} />
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-b16p text-n700">{project.description}</p>
              {/* Highlights */}
              <ul className="flex-col-start-start gap-2">
                {project.highlights.map((item, j) => (
                  <li key={j} className="flex-row-start text-b14p text-n700 gap-2">
                    <span className="bg-s500 mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              {project.details && (
                <details className="border-n200 w-full rounded-xl border">
                  <summary className="text-b14p text-n900 hover:bg-n50 focus-visible:ring-p600 cursor-pointer rounded-xl px-4 py-3 font-medium focus-visible:ring-2">
                    {project.details.title}
                  </summary>
                  <ul className="text-b14p text-n700 mx-4 mb-4 list-disc space-y-2 pl-5">
                    {project.details.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </details>
              )}
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.techStack.map((tech) => (
                  <span key={tech} className="text-b14 bg-s500/10 text-s700 rounded-lg px-3 py-1">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
