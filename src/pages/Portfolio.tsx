import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { profile, projects, tech } from '../data/profile'

export function Portfolio() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.title = `Portfolio · ${profile.name}`
    return () => {
      document.title = profile.name
    }
  }, [])

  return (
    <section className="mx-auto min-h-screen w-[90vw] max-w-4xl py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="animate-fade-up">
        <Link
          to="/"
          className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink hover:decoration-ink"
        >
          <span aria-hidden>← </span>
          {profile.name}
        </Link>
      </nav>

      <header className="animate-fade-up pb-6 pt-8 sm:pb-8 sm:pt-10">
        <h1 className="font-display text-5xl font-normal leading-[0.95] tracking-[-0.04em] text-ink sm:text-7xl">
          Portfolio
        </h1>
        <p className="mt-4 text-base text-muted">
          Projects I built on my own.
        </p>
      </header>

      <section aria-label="Projects" className="animate-fade-up pb-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.name}>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-ink"
              >
                {project.link.kind === 'app-store' ? (
                  <div className="grid h-32 grid-cols-3 gap-1.5 overflow-hidden bg-accent-soft px-3 pt-3">
                    {project.link.previews.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${project.name} App Store screenshot ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full rounded-t-lg object-cover object-top"
                      />
                    ))}
                  </div>
                ) : (
                  <img
                    src={project.link.previews[0]}
                    alt={`${project.link.label} website`}
                    loading="lazy"
                    decoding="async"
                    className="h-32 w-full object-cover object-left-top"
                  />
                )}
                <div className="flex flex-1 flex-col border-t border-line p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="h-9 w-9 shrink-0 rounded-[22%] border border-line object-cover"
                    />
                    <div className="min-w-0">
                      <h2 className="text-base font-semibold leading-tight text-ink">
                        {project.name} <span className="text-xs font-normal text-muted">({project.date})</span>
                      </h2>
                      <p className="text-xs text-muted">{project.tagline}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85">{project.story}</p>
                  <ul aria-label={`${project.name} stack`} className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {project.stack.map((id) => (
                      <li
                        key={id}
                        className="inline-flex items-center gap-1 rounded-full border border-line px-2 py-0.5 text-[11px] text-ink"
                      >
                        <img src={tech[id].logo} alt="" aria-hidden className="h-3 w-3" />
                        {tech[id].name}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 flex items-center justify-between text-xs font-semibold text-ink">
                    {project.link.label}
                    <span aria-hidden className="text-muted transition-colors group-hover:text-ink">↗</span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
