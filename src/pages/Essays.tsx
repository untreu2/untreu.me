import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Markdown } from '../components/Markdown'
import { essays, type Essay } from '../content/essays'
import { profile } from '../data/profile'
import { NotFound } from './NotFound'

const files = import.meta.glob<string>('../content/essays/*.md', {
  eager: true, query: '?raw', import: 'default',
})

function read(slug: string) {
  const markdown = files[`../content/essays/${slug}.md`]
  const end = markdown.indexOf('\n')
  return { title: markdown.slice(2, end), body: markdown.slice(end).trim() }
}

const link = 'underline decoration-line underline-offset-4 hover:decoration-ink'
const column = 'mx-auto w-[88vw] max-w-content py-10 sm:py-16'

function Publication({ essay }: { essay: Essay }) {
  return (
    <span className="text-sm text-muted">
      {essay.date} · {essay.url
        ? <a className={link} href={essay.url}>{essay.source} ↗</a>
        : essay.source}
    </span>
  )
}

function EssaysIndex() {
  return (
    <section className={column}>
      <Link to="/" className={link}>{profile.name}</Link>
      <h1 className="mb-8 mt-6 font-display text-6xl tracking-tight">Essays</h1>
      <ul className="space-y-6">
        {essays.map((essay) => (
          <li key={essay.slug} className="flex flex-col items-baseline gap-1 sm:flex-row sm:justify-between sm:gap-6">
            <Link to={`/essays/${essay.slug}`} className={`font-display text-2xl leading-tight ${link}`}>
              {read(essay.slug).title}
            </Link>
            <Publication essay={essay} />
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-relaxed text-muted">
        I’ve been writing and publishing regularly since 2022. These will probably stay here :)
      </p>
    </section>
  )
}

export default function Essays() {
  const { slug } = useParams()
  const essay = essays.find((item) => item.slug === slug)
  const article = slug && essay ? read(slug) : undefined
  const title = article?.title ?? 'Essays'

  useEffect(() => {
    document.title = `${title} · ${profile.name}`
    window.scrollTo({ top: 0, behavior: 'instant' })
    return () => { document.title = profile.name }
  }, [title])

  if (!slug) return <EssaysIndex />
  if (!essay || !article) return <NotFound />

  return (
    <div className={column}>
      <Link to="/essays" className={link}>All essays</Link>
      <header className="my-9">
        <h1 className="mb-3 font-display text-5xl tracking-tight sm:text-6xl">
          {article.title}
        </h1>
        <Publication essay={essay} />
      </header>
      <article className="essay">
        <Markdown>{article.body}</Markdown>
      </article>
      <footer className="mt-12"><Link to="/essays" className={link}>All essays</Link></footer>
    </div>
  )
}
