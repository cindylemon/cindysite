import { useState } from 'react'
import BackLink from '../shared/BackLink.jsx'
import Decor from '../shared/Decor.jsx'
import { heading, showPreviews, projects, decorations, PALETTE } from './data.js'
import '../shared/shared.css'
import './Projects.css'

// "all" plus every tag used in data.js, in order of first appearance
const filters = ['all', ...new Set(projects.flatMap((p) => p.tags))]

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.tags.includes(filter))

  return (
    <div className="scene-page projects">
      <BackLink />
      <Decor items={decorations} />

      <h1 className="projects-heading">{heading}</h1>

      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f} className={`filter-btn${f === filter ? ' active' : ''}`} aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {shown.map((p) => (
          <article key={p.title} className="project-card">
            {/* preview: the project's image, or a colored block with its first letter */}
            {showPreviews && (
              <div className="project-thumb" style={{ '--thumb': p.color ?? PALETTE[projects.indexOf(p) % PALETTE.length] }}>
                {p.image ? <img src={p.image} alt="" /> : <span aria-hidden="true">{p.title[0]}</span>}
              </div>
            )}
            <div className="project-body">
            <h2 className="project-title">{p.title}</h2>
            <p className="project-desc">{p.description}</p>
            <div className="project-tags">
              {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            {p.links.length > 0 && (
              <div className="project-links">
                {p.links.map((l) => <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}
              </div>
            )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
