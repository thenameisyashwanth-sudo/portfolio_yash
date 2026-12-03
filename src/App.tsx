import { useLayoutEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import SkillRoomPage from './pages/SkillRoomPage'
import VeinFusionNet from './pages/VeinFusionNet'
import './index.css'
import './styles/portfolio.css'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
      return
    }
    const id = window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
    return () => clearTimeout(id)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/full-stack" element={<SkillRoomPage roomId="full-stack" />} />
        <Route path="/ai-vision" element={<SkillRoomPage roomId="ai-vision" />} />
        <Route path="/quantum-ml" element={<SkillRoomPage roomId="quantum-ml" />} />
        <Route path="/systems-cloud" element={<SkillRoomPage roomId="systems-cloud" />} />
        <Route path="/research-lab" element={<SkillRoomPage roomId="research-lab" />} />
        <Route path="/work/vein-fusion-net" element={<VeinFusionNet />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
