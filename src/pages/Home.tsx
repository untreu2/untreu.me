import { Link } from 'react-router-dom'
import { posts } from '../content'
import { links, profile } from '../data/profile'

export function Home() {
  return (
    <section className="mx-auto flex min-h-screen w-[90vw] max-w-4xl flex-col justify-center py-8 sm:py-10">
      <div className="animate-fade-up pb-2">
        <h1 className="max-w-2xl font-display text-6xl font-normal leading-[0.9] tracking-[-0.04em] text-ink sm:text-8xl">
          {profile.name}
        </h1>

        <nav aria-label="Links" className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-base underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {link.label}
              <span aria-hidden> ↗</span>
            </a>
          ))}
          <Link
            to="/portfolio"
            className="text-base underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            Portfolio
            <span aria-hidden> →</span>
          </Link>
        </nav>
      </div>

      <section
        aria-label="GitHub activity"
        className="animate-fade-up py-8"
      >
        <a
          href="https://github.com/untreu2"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="View untreu2 on GitHub"
          className="block w-full overflow-x-auto pb-2"
        >
          <img
            // Saved at deploy time (see deploy.yml) so it loads from this site;
            // falls back to the live chart service if the copy is missing.
            src="/github-chart.svg"
            alt="GitHub contribution chart for untreu2"
            width={663}
            height={104}
            decoding="async"
            className="h-auto w-full min-w-[720px] max-w-none"
            onError={(event) => {
              const remote = 'https://ghchart.rshah.org/2da44e/untreu2'
              if (event.currentTarget.src !== remote) event.currentTarget.src = remote
            }}
            // On narrow screens the chart scrolls; start at the most recent months.
            onLoad={(event) => {
              const scroller = event.currentTarget.parentElement
              if (scroller) scroller.scrollLeft = scroller.scrollWidth
            }}
          />
        </a>
      </section>

      {posts.length > 0 && (
        <div className="animate-fade-up border-t border-ink pt-3">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Writing
          </h2>
          <ul>
            {posts.map((entry) => (
              <li key={entry.slug}>
                <Link
                  to={`/posts/${entry.slug}`}
                  className="group grid border-b border-line py-5 sm:grid-cols-[1fr_2fr] sm:gap-8"
                >
                  <h3 className="text-xl font-semibold text-ink">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-base text-muted transition-colors group-hover:text-ink sm:mt-0">
                    {entry.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

    </section>
  )
}
