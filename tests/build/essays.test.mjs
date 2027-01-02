import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { essays } from '../../src/content/essays.ts'

test('every essay has a direct page and intact local images', () => {
  const slugs = essays.map(({ slug }) => slug)
  const files = readdirSync('src/content/essays').filter(name => name.endsWith('.md'))
  assert.deepEqual(slugs.map(slug => slug + '.md').sort(), files.sort())
  for (const route of ['essays', ...slugs.map(slug => 'essays/' + slug)]) {
    const page = readFileSync(`dist/${route}/index.html`, 'utf8')
    assert.match(page, /src="\/assets\//)
    assert.match(page, /<meta name="robots" content="noindex, nofollow, noarchive, noimageindex"/)
    const legacy = route.replace(/^essays/, 'blog')
    assert.equal(readFileSync(`dist/${legacy}/index.html`, 'utf8'), page)
  }
  for (const slug of slugs) {
    const markdown = readFileSync(`src/content/essays/${slug}.md`, 'utf8')
    assert.match(markdown, /^# .+\n\n/)
    assert.doesNotMatch(markdown, /\.gdoc|(?:docs|drive)\.google\.com/i)
    for (const [, path] of markdown.matchAll(/!\[.*?\]\((.*?)\)/g)) {
      assert.match(path, /^images\/[a-z0-9-]+\.(jpg|png)$/)
      assert.deepEqual(readFileSync('dist/essays/' + path), readFileSync('public/essays/' + path))
    }
  }
})

test('each essay links to its original X article', () => {
  for (const essay of essays) {
    assert.equal(essay.source, 'X')
    assert.match(essay.url, /^https:\/\/x\.com\/_untreu\/status\/\d+$/)
  }
})
