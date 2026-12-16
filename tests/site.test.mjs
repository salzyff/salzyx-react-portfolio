import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { projects } from '../src/data/projects.js'

const ROOT = process.cwd()
const read = (file) => readFileSync(join(ROOT, file), 'utf8')
const publicFile = (urlPath) => join(ROOT, 'public', urlPath.replace(/^\//, '').split(/[?#]/)[0])

const html = read('index.html')
const readme = read('README.md')

const walk = (entry) =>
  statSync(entry).isDirectory()
    ? readdirSync(entry).flatMap((name) => walk(join(entry, name)))
    : [entry]

test('document title and description are clean and within a sensible length', () => {
  assert.ok(html.includes('<html lang="en">'))
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''
  const description =
    html.match(/<meta\s+name="description"\s+content="([^"]+)"/s)?.[1] ?? ''

  assert.ok(title.includes('Salam Akapo'), 'title should include the name')
  assert.ok(title.length >= 20 && title.length <= 70, `title length is ${title.length}`)
  assert.ok(description.length >= 100 && description.length <= 170, `description length is ${description.length}`)
  for (const [label, value] of [['title', title], ['description', description]]) {
    assert.ok(!/[\uFFFD]|\?\?/.test(value), `${label} contains encoding damage`)
  }
  assert.match(html, /<meta charset="UTF-8" \/>/i)
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1.0" \/>/)
})

test('canonical, Open Graph and Twitter metadata are complete', () => {
  assert.ok(html.includes('<link rel="canonical" href="https://www.salamakapo.com.ng/" />'))

  const meta = (attr, key) => {
    const pattern = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="([^"]+)"`, 's')
    return html.match(pattern)?.[1] ?? ''
  }

  assert.equal(meta('property', 'og:type'), 'website')
  assert.equal(meta('property', 'og:url'), 'https://www.salamakapo.com.ng/')
  assert.ok(meta('property', 'og:title').includes('Salam Akapo'))
  assert.ok(meta('property', 'og:description').length >= 60)
  assert.equal(meta('property', 'og:image'), 'https://www.salamakapo.com.ng/og-image.jpg')
  assert.equal(meta('property', 'og:image:width'), '1200')
  assert.equal(meta('property', 'og:image:height'), '630')
  assert.ok(meta('property', 'og:image:alt').length > 10)
  assert.equal(meta('name', 'twitter:card'), 'summary_large_image')
  assert.equal(meta('name', 'twitter:image'), 'https://www.salamakapo.com.ng/og-image.jpg')

  const ogImage = readFileSync(join(ROOT, 'public', 'og-image.jpg'))
  assert.ok(ogImage.length > 30_000, 'OG image should be a real rendered image')
  assert.equal(ogImage[0], 0xff)
  assert.equal(ogImage[1], 0xd8)
})

test('every local asset referenced by index.html exists in public', () => {
  const refs = new Set()
  for (const match of html.matchAll(/(?:href|src|imagesrcset)="([^"]+)"/g)) {
    for (const token of match[1].split(/[,\s]+/)) {
      const value = token.trim()
      if (value.startsWith('/') && !value.startsWith('//')) {
        refs.add(value.split(/\s+/)[0])
      }
    }
  }
  assert.ok(refs.size >= 8, `expected several local references, got ${refs.size}`)
  for (const ref of refs) {
    // Vite entry scripts live in src/, everything else is served from public/.
    const target = ref.startsWith('/src/') ? join(ROOT, ref) : publicFile(ref)
    assert.ok(existsSync(target), `index.html references missing file: ${ref}`)
  }

  assert.ok(html.includes('rel="preload"') && html.includes('/fonts/space-grotesk-latin-var.woff2'))
  assert.ok(html.includes('/fonts/instrument-serif-italic-latin.woff2'))
  assert.ok(html.includes('type="image/avif"') && html.includes('/images/projects/ceeyline-960.avif'))
  assert.ok(html.includes('rel="apple-touch-icon"'))
  assert.ok(html.includes('<noscript>'))
})

test('structured data parses and describes the developer', () => {
  const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
  assert.ok(raw, 'JSON-LD block is missing')
  const data = JSON.parse(raw)
  const nodes = data['@graph']
  assert.ok(Array.isArray(nodes))
  const person = nodes.find((node) => node['@type'] === 'Person')
  const website = nodes.find((node) => node['@type'] === 'WebSite')
  assert.ok(person && website)
  assert.equal(person.name, 'Salam Akapo')
  assert.equal(person.jobTitle, 'Full-Stack Web Developer')
  assert.ok(person.sameAs.includes('https://github.com/salzyff'))
  assert.ok(person.knowsAbout.includes('PostgreSQL'))
  assert.equal(website.url, 'https://www.salamakapo.com.ng/')
  const portrait = person.image.replace('https://www.salamakapo.com.ng', '')
  assert.ok(existsSync(publicFile(portrait)), `JSON-LD image is missing: ${portrait}`)
})

test('fonts used in CSS exist in public/fonts', () => {
  const css = ['src/styles/base.css', 'src/styles.css'].map(read).join('\n')
  const fonts = [...new Set([...css.matchAll(/\/fonts\/[a-z0-9.-]+\.woff2/g)].map((m) => m[0]))]
  assert.equal(fonts.length, 4)
  for (const font of fonts) {
    assert.ok(existsSync(publicFile(font)), `missing font: ${font}`)
    assert.ok(statSync(publicFile(font)).size > 5_000, `font looks empty: ${font}`)
  }
})

test('robots.txt and sitemap.xml point at the production domain', () => {
  const robots = read('public/robots.txt')
  assert.match(robots, /^User-agent: \*/m)
  assert.match(robots, /^Allow: \/$/m)
  assert.match(robots, /^Sitemap: https:\/\/www\.salamakapo\.com\.ng\/sitemap\.xml$/m)

  const sitemap = read('public/sitemap.xml')
  assert.ok(sitemap.includes('<loc>https://www.salamakapo.com.ng/</loc>'))
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/)
  assert.ok(!sitemap.includes('undefined'))
})

test('only verified live project links and public repositories are exposed', () => {
  const expectedLinks = {
    klasora: 'https://klasora-three.vercel.app/',
    blaykik: 'https://blaykik-store.vercel.app/',
    'plan-b': 'https://amazonhackathon.vercel.app/',
    safespace: 'https://safespace-seven-delta.vercel.app/',
    'study-ai': 'https://www.studyai.name.ng',
    waypoint: 'https://waypointdemo.vercel.app',
    wearayo: 'https://wearayo.vercel.app',
    burry: 'https://burrycouture.vercel.app/',
  }
  const expectedRepos = {
    ceeydrip: 'salzyff/Ceeydrip',
    'plan-b': 'salzyff/amazonhackathon',
    safespace: 'salzyff/Safespace',
    'study-ai': 'salzyff/ai-study-assistant',
    waypoint: 'salzyff/Waypoint',
    wearayo: 'salzyff/wearayo',
    burry: 'salzyff/Burry-Couture',
    akapsys: 'salzyff/project2',
  }

  const actualLinks = Object.fromEntries(
    projects.filter((project) => project.link).map((project) => [project.id, project.link.url]),
  )
  const actualRepos = Object.fromEntries(
    projects.filter((project) => project.repository).map((project) => [project.id, project.repository]),
  )
  assert.deepEqual(actualLinks, expectedLinks)
  assert.deepEqual(actualRepos, expectedRepos)

  // Projects without real screenshots must never point at unrelated placeholder demos.
  for (const id of ['tallyra', 'sellora']) {
    const project = projects.find((entry) => entry.id === id)
    assert.equal(project.link, null)
    assert.equal(project.repository, null)
    assert.equal(project.image, undefined)
  }
})

test('paused or offline deployments are never linked in the site or docs', () => {
  const banned = [
    'ceeydrip.vercel.app',
    'ceeline.vercel.app',
    'tallyra.vercel.app',
    'sellora.vercel.app',
    'project2-nine-rho',
  ]
  const files = [
    'index.html',
    'README.md',
    ...walk(join(ROOT, 'src')).filter((file) => /\.(jsx?|css|mjs)$/.test(file)),
  ]
  for (const file of files) {
    const text = readFileSync(file, 'utf8')
    for (const host of banned) {
      assert.ok(!text.includes(host), `${file.replace(ROOT, '').trim()} must not mention ${host}`)
    }
  }
})

test('README documents setup, testing and honest project statuses', () => {
  for (const snippet of ['npm run dev', 'npm run build', 'npm test', 'npm run images']) {
    assert.ok(readme.includes(snippet), `README should mention ${snippet}`)
  }
  for (const project of projects) {
    assert.ok(readme.includes(project.title), `README should mention ${project.title}`)
  }
  assert.ok(readme.includes('design-assets/'))
  assert.ok(readme.includes('Deployment paused'))
})
