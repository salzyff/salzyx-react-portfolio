import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import {
  categories,
  featuredProject,
  leadProject,
  pad,
  projects,
} from '../src/data/projects.js'

const PUBLIC = join(process.cwd(), 'public')
const STATUS_TONES = new Set(['live', 'paused', 'dev', 'local', 'source'])
const COVER_THEMES = new Set(['midnight', 'ivory'])
const PROJECT_WIDTHS = [640, 960, 1332, 1600]

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0

test('dataset has unique, sequential ids and numbers', () => {
  const ids = projects.map((project) => project.id)
  assert.equal(new Set(ids).size, ids.length, 'project ids must be unique')
  projects.forEach((project, index) => {
    assert.equal(project.number, pad(index + 1), `${project.id} should be number ${pad(index + 1)}`)
    assert.match(project.id, /^[a-z0-9-]+$/)
  })
  assert.equal(projects.length, 14)
})

test('every project is complete and uses a valid category and status', () => {
  const allowedCategories = new Set(categories.filter((category) => category !== 'All work'))

  for (const project of projects) {
    assert.ok(isNonEmptyString(project.title), `${project.id}: title`)
    assert.ok(isNonEmptyString(project.type), `${project.id}: type`)
    assert.ok(isNonEmptyString(project.summary), `${project.id}: summary`)
    assert.ok(isNonEmptyString(project.problem), `${project.id}: problem`)
    assert.ok(allowedCategories.has(project.category), `${project.id}: category "${project.category}"`)
    assert.equal(typeof project.featured, 'boolean', `${project.id}: featured`)

    assert.ok(Array.isArray(project.built) && project.built.length > 0, `${project.id}: built`)
    project.built.forEach((item) => assert.ok(isNonEmptyString(item), `${project.id}: empty built item`))

    assert.ok(Array.isArray(project.tags) && project.tags.length > 0, `${project.id}: tags`)
    project.tags.forEach((tag) => assert.ok(isNonEmptyString(tag), `${project.id}: empty tag`))

    assert.equal(typeof project.note, 'string', `${project.id}: note`)

    assert.ok(project.status && STATUS_TONES.has(project.status.tone), `${project.id}: status tone`)
    assert.ok(isNonEmptyString(project.status.label), `${project.id}: status label`)
  }
})

test('every category has at least one project and All work counts them all', () => {
  assert.equal(categories[0], 'All work')
  for (const category of categories.slice(1)) {
    assert.ok(
      projects.some((project) => project.category === category),
      `category "${category}" should have projects`,
    )
  }
  const featured = projects.filter((project) => project.featured)
  assert.ok(featured.length >= 4)
  assert.equal(leadProject?.id, 'klasora')
  assert.equal(featuredProject?.id, 'ceeyline')
  assert.ok(featuredProject.featured)
})

test('links, repositories and honesty rules are respected', () => {
  for (const project of projects) {
    if (project.link !== null) {
      assert.ok(project.link && typeof project.link === 'object', `${project.id}: link shape`)
      assert.match(project.link.url, /^https:\/\/[^\s]+$/, `${project.id}: link must be https`)
      assert.ok(isNonEmptyString(project.link.label), `${project.id}: link label`)
    }
    if (project.repository !== null) {
      assert.match(project.repository, /^salzyff\/[A-Za-z0-9._-]+$/, `${project.id}: repository`)
    }
    // Paused deployments and unreleased products must not expose a live link.
    if (project.status.tone === 'paused' || project.status.tone === 'dev') {
      assert.equal(project.link, null, `${project.id}: ${project.status.tone} projects cannot have a live link`)
    }
  }
  assert.equal(featuredProject.link, null)
  assert.equal(projects.find((project) => project.id === 'ceeydrip')?.link, null)
})

test('projects without a screenshot use a complete typographic cover', () => {
  for (const project of projects) {
    const hasImage = Boolean(project.image)
    const hasCover = Boolean(project.cover)
    if (hasImage) {
      assert.equal(hasCover, false, `${project.id}: should not have both image and cover`)
      assert.equal(project.image, project.id, `${project.id}: image base should match id`)
      assert.ok(isNonEmptyString(project.imageAlt), `${project.id}: imageAlt required with image`)
    } else {
      assert.equal(hasCover, true, `${project.id}: needs either an image or a cover`)
      assert.ok(COVER_THEMES.has(project.cover.theme), `${project.id}: cover theme`)
      assert.ok(isNonEmptyString(project.cover.eyebrow), `${project.id}: cover eyebrow`)
      assert.ok(isNonEmptyString(project.cover.wordmark), `${project.id}: cover wordmark`)
      assert.ok(isNonEmptyString(project.cover.tagline), `${project.id}: cover tagline`)
      assert.ok(
        Array.isArray(project.cover.ledger) && project.cover.ledger.length === 3,
        `${project.id}: cover ledger should have three entries`,
      )
    }
  }
})

test('every screenshot referenced by the data has all generated variants', () => {
  const imageProjects = projects.filter((project) => project.image)
  const folder = join(PUBLIC, 'images', 'projects')
  const files = new Set(readdirSync(folder))

  for (const project of imageProjects) {
    for (const width of PROJECT_WIDTHS) {
      for (const ext of ['avif', 'webp']) {
        const name = `${project.image}-${width}.${ext}`
        assert.ok(files.has(name), `missing generated image: ${name}`)
        assert.ok(existsSync(join(folder, name)))
      }
    }
    assert.ok(files.has(`${project.image}-1600.jpg`), `missing fallback JPEG for ${project.image}`)
  }

  const allowed = new Set()
  for (const project of imageProjects) {
    for (const width of PROJECT_WIDTHS) {
      allowed.add(`${project.image}-${width}.avif`)
      allowed.add(`${project.image}-${width}.webp`)
    }
    allowed.add(`${project.image}-1600.jpg`)
  }
  const unexpected = [...files].filter((name) => !allowed.has(name))
  assert.deepEqual(unexpected, [], 'generated image folder should not contain orphan files')
})

test('portrait variants exist for the About section', () => {
  for (const width of [480, 720, 900]) {
    for (const ext of ['avif', 'webp']) {
      assert.ok(
        existsSync(join(PUBLIC, 'images', `portrait-${width}.${ext}`)),
        `missing portrait-${width}.${ext}`,
      )
    }
  }
  assert.ok(existsSync(join(PUBLIC, 'images', 'portrait-900.jpg')))
})
