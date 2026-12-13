import { Link } from 'react-router-dom'
import { clubs } from './scenes/experiences/data.js'
import trainCar from './assets/train.svg'
import lighthouse from './assets/lighthouse.svg'
import ground from './assets/ground.png'
import resume from './assets/CindyWuResumeS27.pdf'
import minion from './assets/otto.svg'
import './App.css'


export default function Lighthouse() {
  // warm the cache with the experiences-page images, but only once the lighthouse
  // has finished loading so they never compete with it
  const preloadExperiences = () => {
    const urls = [trainCar, ...clubs.map((c) => c.logo)]
    const go = () => urls.forEach((u) => { new Image().src = u })
    if ('requestIdleCallback' in window) requestIdleCallback(go)
    else setTimeout(go, 500)
  }

  // plain href="#menu" would change the HashRouter route, so scroll manually
  const scrollToMenu = (e) => {
    e.preventDefault()
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="page">
      <div className="scene">
        <img src={ground} alt="the rocks and the water" className="layer ground-img" />
        <img src={lighthouse} alt="A red and white lighthouse" className="layer lighthouse-img" onLoad={preloadExperiences} fetchPriority="high" />
        <img src={minion} alt="minion swimming in the water" className='layer minion-img' />
        {/* water rippling out of the minion? */}

        <div className="screens">
          <section id="top" className="screen">
            <div className="title-block">
              <h1 className="name">cindy wu</h1>
              <nav className="top-links">
                <a href="#menu" className="info-link" onClick={scrollToMenu}>info</a>
                <a href={resume} target="_blank" rel="noreferrer">resume</a>
              </nav>
            </div>
          </section>

          <section id="menu" className="screen">
            <nav className="main-links">
              <Link to="/about">about</Link>
              <Link to="/experiences">experiences</Link>
              <Link to="/projects">projects</Link>
            </nav>
          </section>

          <section id="thanks" className="screen">
            <p className="thanks">thank you!</p>
          </section>
        </div>
      </div>
    </div>
  )
}