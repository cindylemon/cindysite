import BackLink from '../shared/BackLink.jsx'
import Decor from '../shared/Decor.jsx'
import { heading, photo, paragraphs, links, decorations } from './data.js'
import '../shared/shared.css'
import './About.css'

export default function About() {
  return (
    <div className="scene-page about">
      <BackLink />
      <Decor items={decorations} />

      <article className="about-card">
        {photo && <img className={`about-photo ${photo.shape ?? 'round'}`} src={photo.src} alt={photo.alt ?? ''} />}
        <h1 className="about-heading">{heading}</h1>
        {paragraphs.map((p, i) => <p key={i} className="about-text" dangerouslySetInnerHTML={{ __html: p }} />)}
        <div className="about-links">
          {links.map((l) => (
            <a key={l.label} className="pill" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
        </div>
      </article>
    </div>
  )
}
