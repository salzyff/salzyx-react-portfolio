import { buildSrcSet } from '../lib/images'
import ProjectCover from './ProjectCover'

/**
 * Responsive screenshot (AVIF → WebP → JPEG) or the typographic cover when a
 * project has no real capture. Screenshots render at 1332 × 926.
 */
export default function ProjectImage({ project, sizes = '100vw', priority = false }) {
  if (project.cover) return <ProjectCover cover={project.cover} />

  const base = `/images/projects/${project.image}`
  return (
    <picture>
      <source type="image/avif" srcSet={buildSrcSet(base, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet(base, 'webp')} sizes={sizes} />
      <img
        src={`${base}-1600.jpg`}
        alt={project.imageAlt}
        width="1332"
        height="926"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
      />
    </picture>
  )
}
