function xArticle(slug: string, date: string, id: string) {
  return { slug, date, source: 'X', url: `https://x.com/_untreu/status/${id}` }
}

export interface Essay {
  slug: string
  date: string
  source: string
  url?: string
}

export const essays: Essay[] = [
  xArticle('statistics-are-bullshit', 'Jan 1, 2027', '2138962321837891978'),
  xArticle('a-shorter-list-for-2027', 'Dec 31, 2026', '2138580882596278399'),
  xArticle('is-money-everything', 'Dec 24, 2026', '2136196167079739895'),
  xArticle('how-to-escape-poverty', 'Dec 24, 2026', '2135961039002869772'),
]

export const essayPaths = ['', ...essays.map(({ slug }) => `/${slug}`)]
