import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import PanchKedar from '../pages/PanchKedar'
import PanchBadri from '../pages/PanchBadri'
import AskAI from '../pages/AskAI'
import About from '../pages/About'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/panch-kedar" element={<PanchKedar />} />
      <Route path="/panch-badri" element={<PanchBadri />} />
      <Route path="/ask-ai" element={<AskAI />} />
      <Route path="/about" element={<About />} />
    </Routes>
  )
}

export default AppRoutes
