import { Routes, Route, Navigate } from 'react-router-dom'
import Lighthouse from './Lighthouse.jsx'
import Experiences from './scenes/experiences/Experiences.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Lighthouse />} />
      <Route path="/experiences" element={<Experiences />} />
      {/* /about and /projects aren't built yet, so send them home for now */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
