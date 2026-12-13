import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Lighthouse from './Lighthouse.jsx'
import Experiences from './scenes/experiences/Experiences.jsx'
import About from './scenes/about/About.jsx'
import Projects from './scenes/projects/Projects.jsx'

// every page change starts at the top (otherwise you land wherever the last page was scrolled)
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
    <ScrollToTop />
    <Routes>
      <Route path="/" element={<Lighthouse />} />
      <Route path="/experiences" element={<Experiences />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
  )
}
