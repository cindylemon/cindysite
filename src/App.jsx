import { Routes, Route, Navigate } from 'react-router-dom'
import Lighthouse from './Lighthouse.jsx'
import Experiences from './scenes/experiences/Experiences.jsx'
import About from './scenes/about/About.jsx'
import Projects from './scenes/projects/Projects.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Lighthouse />} />
      <Route path="/experiences" element={<Experiences />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
